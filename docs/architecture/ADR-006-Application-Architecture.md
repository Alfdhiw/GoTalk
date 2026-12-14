---
document_id: ADR-006
title: Arsitektur Aplikasi GoTalk
version: 1.0.0
status: Disetujui
task_status: Selesai
approved_at: 2026-12-14
---

# ADR-006 — Arsitektur Aplikasi GoTalk

## Konteks

Keputusan arsitektur P02 untuk prototipe M0 dan persiapan MVP serta pilot GoTalk. Cakupan fitur dan tahapan mengikuti [PRD Master](../product/PRD-Master-GoTalk.md) dan [Product Roadmap](../product/Product-Roadmap.md).

## Keputusan yang disetujui

- **006-A.** Gunakan klien React dan server Node.js modular dalam satu repositori. Bagikan tipe pesan sesi. Pisahkan modul sesi, transkripsi, saran, analitik, identitas, dan kuota sesuai tahap implementasi.
- **006-B.** Server menentukan status sesi, mulai asistensi, pemakaian kuota, dan penutupan. Klien menangani izin dan pengambilan audio. Gunakan ID sesi dan ID perintah agar pengiriman ulang tidak memulai sesi atau mengurangi kuota dua kali.
- **006-C.** Tahan saran ketika audio hilang dan tampilkan status pemulihan. Pada MVP, sambungkan kembali ke sesi yang sama sesuai PRD. Waktu wawancara tetap berjalan. Menit latihan dijeda dengan jendela sambung kembali lima menit. Uji bahwa pesan lama tidak menampilkan saran kedaluwarsa.
