---
document_id: ADR-007
title: Penggunaan AI dan Pengelolaan Token GoTalk
version: 1.0.0
status: Disetujui
task_status: Selesai
approved_at: 2026-12-14
---

# ADR-007 — Penggunaan AI dan Pengelolaan Token GoTalk

## Konteks

Keputusan arsitektur P02 untuk prototipe M0 dan persiapan MVP serta pilot GoTalk. Cakupan fitur dan tahapan mengikuti [PRD Master](../product/PRD-Master-GoTalk.md) dan [Product Roadmap](../product/Product-Roadmap.md).

## Keputusan yang disetujui

- **007-A.** Panggil model setelah pertanyaan cukup utuh. Kirim pertanyaan, konteks terbaru yang relevan, dan fakta kandidat yang diperlukan. Deduplicasi pertanyaan dalam satu sesi. Tahan saran bila audio atau fakta kandidat tidak mencukupi.
- **007-B.** Uji satu model saran terlebih dahulu. Ukur relevansi, ketepatan terhadap fakta kandidat, latensi, token, dan biaya per saran. Gunakan hasil M0 untuk menetapkan batas konteks dan keluaran. Pilihan model dicatat di ADR-003 berdasarkan hasil uji.
- **007-C.** Ukur audio tertagih per aliran, token masuk dan keluar, serta estimasi biaya. Pada setiap permintaan sesi gratis baru, periksa anggaran pilot Rp500.000 per bulan sesuai PRD-10. Jumlahkan biaya terpakai, perkiraan biaya sisa sesi aktif, dan biaya sesi baru. Reservasikan anggaran secara atomik. Jika batas terlampaui, tahan sesi baru, pertahankan kuota, serta izinkan sesi aktif selesai dan pendaftaran tetap terbuka.
