"""Run the GoTalk M0 streaming benchmark.

Install websockets >= 15. Run with --prompts for the exact recording script.
Record indonesia.wav and campuran.wav as mono PCM16 WAV at 16000 Hz.
Pass the folder containing those files. Set SONIOX_API_KEY and DEEPGRAM_API_KEY
in the local environment. Use --check to validate inputs without external calls.
"""
import argparse
import asyncio
from array import array
import json
import os
from pathlib import Path
import random
import re
import sys
import time
from urllib.parse import urlencode
import wave

RATE = 16000
PROMPTS = {
    "indonesia": "Nama saya Rani Pratama. Saya mengelola dua belas proyek dan memperbaiki proses pendaftaran.",
    "campuran": "Saya Dimas Putra. In the last sprint, saya mengurangi waktu deployment dari lima belas menjadi tujuh menit menggunakan GitHub Actions.",
}
KEYS = {"Soniox": "SONIOX_API_KEY", "Deepgram": "DEEPGRAM_API_KEY"}


def read_pcm(path):
    with wave.open(str(path), "rb") as file:
        if (file.getnchannels(), file.getsampwidth(), file.getframerate()) != (1, 2, RATE):
            raise ValueError(f"{path.name} harus mono PCM16, 16000 Hz")
        samples = file.readframes(file.getnframes())
    if not samples or len(samples) > 2 * RATE * 60:
        raise ValueError(f"{path.name} harus berisi audio maksimal 60 detik")
    return samples


def add_noise(pcm):
    data = array("h")
    data.frombytes(pcm)
    if sys.byteorder != "little":
        data.byteswap()
    rng = random.Random(83)
    rms = (sum(x * x for x in data) / len(data)) ** 0.5
    amplitude = round(rms * (3 ** 0.5) / 10)  # nominal SNR 20 dB
    noisy = array("h", (max(-32768, min(32767, x + rng.randint(-amplitude, amplitude))) for x in data))
    if sys.byteorder != "little":
        noisy.byteswap()
    return noisy.tobytes()


def word_error_rate(reference, transcript):
    expected, received = (re.findall(r"\w+", t.casefold()) for t in (reference, transcript))
    prev = list(range(len(received) + 1))
    for j, word in enumerate(expected, 1):
        curr = [j]
        for k, other in enumerate(received, 1):
            curr.append(min(prev[k] + 1, curr[-1] + 1, prev[k - 1] + (word != other)))
        prev = curr
    return round(prev[-1] / len(expected), 4)


async def bench(provider, pcm, reference):
    from websockets.asyncio.client import connect

    soniox = provider == "Soniox"
    key = os.environ[KEYS[provider]]
    query = urlencode({
        "model": "nova-3", "language": "multi", "encoding": "linear16",
        "sample_rate": RATE, "channels": 1, "mip_opt_out": "true",
    })
    url = ("wss://stt-rt.soniox.com/transcribe-websocket" if soniox
           else "wss://api.deepgram.com/v1/listen?" + query)
    headers = {"Authorization": ("Bearer " if soniox else "Token ") + key}
    parts, times = [], {}
    async with connect(url, additional_headers=headers, open_timeout=10, close_timeout=5) as ws:
        if soniox:
            await ws.send(json.dumps({
                "model": "stt-rt-v6", "audio_format": "pcm_s16le",
                "sample_rate": RATE, "num_channels": 1, "language_hints": ["id", "en"],
            }))

        async def receive():
            async for raw in ws:
                event = json.loads(raw)
                if event.get("error_code") or event.get("error_type") or event.get("type") == "Error":
                    raise RuntimeError("Penyedia mengembalikan kesalahan API")
                if soniox:
                    final = "".join(t["text"] for t in event.get("tokens", [])
                                    if t.get("is_final") and t["text"] not in ("<end>", "<fin>"))
                else:
                    alternatives = event.get("channel", {}).get("alternatives", [])
                    final = alternatives[0]["transcript"] if alternatives and event.get("is_final") else ""
                if final.strip():
                    parts.append(final)
                    times["last_final"] = time.monotonic()
                if soniox and event.get("finished"):
                    return

        async def send():
            started = time.monotonic()
            for offset in range(0, len(pcm), RATE // 5):
                await ws.send(pcm[offset:offset + RATE // 5])
                await asyncio.sleep(max(0, started + min(offset + RATE // 5, len(pcm)) / (2 * RATE)
                                        - time.monotonic()))
            times["audio_end"] = time.monotonic()
            await ws.send("" if soniox else json.dumps({"type": "CloseStream"}))

        async with asyncio.timeout(len(pcm) / (2 * RATE) + 20):
            async with asyncio.TaskGroup() as group:
                group.create_task(receive())
                group.create_task(send())

    transcript = ("" if soniox else " ").join(parts).strip()
    if not transcript:
        raise RuntimeError("Penyedia tidak mengembalikan transkrip final")
    return {
        "transcript": transcript, "reference": reference,
        "audio_seconds": len(pcm) / (2 * RATE),
        "word_error_rate_raw": word_error_rate(reference, transcript),
        "last_final_relative_to_audio_end_ms": round(
            (times["last_final"] - times["audio_end"]) * 1000
        ),
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("clips", nargs="?", type=Path)
    parser.add_argument("--prompts", action="store_true")
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    if args.prompts:
        print(json.dumps(PROMPTS, ensure_ascii=False, indent=2))
        return 0
    if args.clips is None:
        parser.error("berikan folder rekaman atau gunakan --prompts")
    cases = {name: (read_pcm(args.clips / f"{name}.wav"), ref) for name, ref in PROMPTS.items()}
    mixed, ref = cases["campuran"]
    cases["gangguan_ringan"] = (add_noise(mixed), ref)
    if args.check:
        for name, (pcm, _) in cases.items():
            print(name, len(pcm) / (2 * RATE), "detik")
        return 0
    missing = [name for name in KEYS.values() if not os.getenv(name)]
    if missing:
        parser.error("variabel lingkungan belum tersedia: " + ", ".join(missing))
    failed = False
    for provider in KEYS:
        for case, (pcm, reference) in cases.items():
            try:
                result = asyncio.run(bench(provider, pcm, reference))
            except Exception as exc:
                failed = True
                result = {"error": type(exc).__name__}
            print(json.dumps({"provider": provider, "case": case, **result}, ensure_ascii=False), flush=True)
    return int(failed)


if __name__ == "__main__":
    sys.exit(main())
