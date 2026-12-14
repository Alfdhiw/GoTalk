---
title: System Architecture GoTalk
version: 1.0.0
status: Disetujui
approved_at: 2026-12-14
---

# System Architecture GoTalk

## Cakupan M0 (SA-01)

React/Vite dan Node.js/TypeScript berjalan lokal. Gunakan Chrome di Windows, latihan bersuara, dan simulasi wawancara Google Meet dengan fakta kandidat contoh. Simulasikan penawaran izin mikrofon saat login pertama. Akun, PostgreSQL, dan kuota pilot masuk tahap MVP.

```mermaid
flowchart TD
    A["Audio tab Meet simulasi"] --> C["Chrome dan React"]
    B["Mikrofon kandidat berizin"] --> C
    C <-->|"WebSocket sesi"| D["Node.js GoTalk"]
    D <-->|"Audio dan transkrip"| E["Deepgram"]
    D <-->|"Konteks relevan dan saran"| F["Model pembuat saran"]
```

## Alur sesi (SA-02 sampai SA-04)

1. Pada wawancara, minta konfirmasi izin asistensi sebelum berbagi tab. Mikrofon kandidat opsional untuk analisis. Pada latihan bersuara, mikrofon adalah sumber audio. Video dikecualikan dari transmisi.
2. Browser mengubah tiap sumber ke PCM signed 16-bit little-endian mono 16 kHz, lalu mengirim potongan berurutan dengan identitas sumber pada satu WebSocket sesi. Batasi antrean per sumber. Jika audio tertinggal melewati batas, tahan saran, tampilkan gangguan dan pulihkan dari audio baru. Ukuran potongan, batas antrean, dan kebutuhan deteksi aktivitas suara diuji di M0.
3. Server mengendalikan status sesi dan meneruskan audio ke Deepgram. Gunakan transkrip final untuk mendeteksi pertanyaan yang cukup utuh. Pada wawancara, audio tab menjadi sumber pertanyaan. Mikrofon kandidat yang diizinkan menyediakan bahan analisis jawaban. Deduplicasi pertanyaan dan kirim konteks relevan serta fakta kandidat yang diperlukan ke model saran.
4. Saat audio tab hilang, tahan saran dan tampilkan **Pilih ulang tab Google Meet**. Setelah gangguan koneksi, cegah saran lama muncul sebagai saran baru. Saat penutupan, hentikan pengambilan dan penerusan audio, selesaikan analisis bila memungkinkan, lalu lepaskan data sementara termasuk ketika analisis gagal. Aturan sambung kembali dan kuota MVP mengikuti PRD Master.

## Batas akses dan data

Browser menangani izin serta pengambilan sumber. Server menyimpan kredensial penyedia, menjaga konteks sementara, dan mengendalikan sesi. Deepgram menerima audio yang diperlukan. Model pembuat saran menerima pertanyaan, konteks relevan, dan fakta kandidat yang diperlukan. Pilot mengikuti HTTPS/WSS, otorisasi akun, dan perlindungan data pada ADR-005 serta ADR-008. Penggunaan audio wawancara nyata menunggu verifikasi retensi penyedia.

## Acuan

- [Data Model v1](Data-Model-v1.md)
- [Review ADR M0](M0-ADR-Review.md)
- [PRD Master](../product/PRD-Master-GoTalk.md)
