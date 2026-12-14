---
document_id: ADR-009
title: Pengujian dan Observabilitas GoTalk
version: 1.0.0
status: Disetujui
task_status: Selesai
approved_at: 2026-12-14
---

# ADR-009 — Pengujian dan Observabilitas GoTalk

## Konteks

Keputusan arsitektur P02 untuk prototipe M0 dan persiapan MVP serta pilot GoTalk. Cakupan fitur dan tahapan mengikuti [PRD Master](../product/PRD-Master-GoTalk.md) dan [Product Roadmap](../product/Product-Roadmap.md).

## Keputusan yang disetujui

- **009-A.** Uji Chrome di Windows untuk izin audio tab dan mikrofon, penolakan mikrofon, audio tab hilang, panggilan tetap terdengar, jaringan melambat atau terputus, kegagalan penyedia, dan pembersihan data ketika sesi ditutup. Uji alur dari akhir pertanyaan hingga saran tampil.
- **009-B.** Gunakan skenario Bahasa Indonesia, campuran Indonesia–Inggris, dan campuran dengan gangguan ringan. Catat WER mentah dan WER setelah normalisasi angka. Nilai nama, angka, istilah teknis, dan kesesuaian saran dengan fakta kandidat secara terpisah. Ukur latensi dari akhir pertanyaan hingga saran tampil dan catat waktu tiap tahap serta jumlah sampel. Tetapkan ambang penerimaan setelah bukti M0 tersedia.
- **009-C.** Gunakan log terstruktur dengan ID korelasi acak, status, durasi, latensi, dan metrik penggunaan. Pantau kegagalan memulai sesi, putus koneksi, error penyedia, dan lonjakan biaya. Uji bahwa log dan pelaporan error mengecualikan audio, transkrip, isi saran, profil, dan kredensial.
