---
document_id: ADR-003
title: Arsitektur AI GoTalk
version: 1.0.0
status: Disetujui
task_status: Selesai
approved_at: 2026-12-14
---

# ADR-003 — Arsitektur AI GoTalk

## Evaluasi penyedia transkripsi M0

Akurasi transkripsi Bahasa Indonesia dan percakapan campuran Indonesia–Inggris menjadi prioritas utama pemilihan penyedia M0. Latensi dan biaya menjadi pembanding antarkandidat. Keputusan dicatat melalui PV-R81.

| Kriteria | Cara membandingkan |
|---|---|
| Akurasi | Gunakan rekaman uji dan transkrip acuan yang sama. Periksa Bahasa Indonesia dan percakapan campuran Indonesia–Inggris. |
| Latensi | Ukur dari akhir pertanyaan hingga transkrip siap dipakai untuk membuat saran. |
| Biaya | Bandingkan biaya untuk durasi dan jumlah aliran audio yang sama. |

Kandidat perlu mendukung transkripsi streaming. Setelah penyedia dipilih, tetapkan format audio dan laju sampel di [ADR-002](ADR-002-Audio-Architecture.md) sesuai PV-R80.

## Kandidat uji awal (PV-R82)

Soniox (`stt-rt-v6`) diuji terlebih dahulu, dengan Deepgram Nova-3 Multilingual sebagai pembanding. Gunakan rekaman simulasi yang sama untuk menilai akurasi Bahasa Indonesia dan campuran Indonesia–Inggris, latensi, serta biaya.

| Kandidat | Estimasi STT per jam, satu aliran |
|---|---:|
| Soniox streaming | US$0,12, perkiraan berbasis token |
| Deepgram Nova-3 Multilingual | US$0,35, dibulatkan dari tarif publik per menit |

Rujukan tarif per 9 Desember 2026. [Soniox](https://soniox.com/pricing) · [Deepgram](https://deepgram.com/pricing)

## Skenario uji transkripsi (PV-R83)

1. Simulasi wawancara seluruhnya dalam Bahasa Indonesia.
2. Simulasi wawancara dengan percakapan campuran Indonesia–Inggris.
3. Simulasi wawancara dengan gangguan audio ringan, misalnya suara latar.

Gunakan rekaman dan transkrip acuan yang sama untuk kedua penyedia pada tiap skenario. Periksa ketepatan nama, angka, dan istilah teknis. Catat latensi dan biaya sesuai kriteria evaluasi M0.

## Keputusan penyedia transkripsi streaming M0

Pada 14 Desember 2026, Pemilik Produk menyetujui **Deepgram Nova-3 Multilingual** untuk M0 (`model=nova-3`, `language=multi`). Format audio mengikuti ADR-002.

Deepgram menghasilkan transkrip untuk ketiga klip benchmark, dengan WER mentah 7,69% untuk Bahasa Indonesia dan 25,00% untuk masing-masing klip campuran. Pada klip campuran, angka 15 dan 7 tetap tepat, sementara nama alat GitHub Actions tidak terbaca lengkap. Soniox mengembalikan `ExceptionGroup` pada ketiga klip. Benchmark ini membuktikan bahwa konfigurasi Deepgram berfungsi pada klip uji. Perbandingan akurasi dan latensi antarkandidat belum tersedia, dan biaya aktual tidak tercatat pada benchmark.

Sebelum penggunaan audio wawancara nyata, verifikasi ketentuan retensi penyedia terhadap PRD Master.

## Integrasi saran M0

Server mendeteksi pertanyaan yang cukup utuh dari transkrip final dan memanggil satu model saran lewat konfigurasi server. Kirim pertanyaan, konteks relevan dan fakta kandidat yang diperlukan. Saat audio terganggu, tahan saran hingga masukan kembali layak.

Tetapkan kandidat model sebelum pengujian alur penuh. Ukur kesesuaian dengan fakta kandidat, latensi, token dan biaya. Pilihan model serta penyempurnaan prompt untuk pilot mengikuti bukti M0.
