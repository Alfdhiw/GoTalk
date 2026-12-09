---
document_id: ADR-003
title: Arsitektur AI GoTalk
version: 0.1.0
status: Draf
task_status: Dalam Proses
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

## Keputusan terbuka

- Kandidat dan penyedia transkripsi untuk M0.
- Model pembuat saran, prompt, integrasi penyedia, dan penanganan gangguan.
