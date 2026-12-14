---
document_id: ADR-008
title: Arsitektur Cloud dan API GoTalk
version: 1.1.0
cloud_infrastructure_status: Proposed
status: Disetujui
task_status: Selesai
approved_at: 2026-12-14
---

# ADR-008 — Arsitektur Cloud dan API GoTalk

## Konteks

Keputusan arsitektur P02 untuk prototipe M0 dan persiapan MVP serta pilot GoTalk. Cakupan fitur dan tahapan mengikuti [PRD Master](../product/PRD-Master-GoTalk.md) dan [Product Roadmap](../product/Product-Roadmap.md).

## Keputusan yang disetujui

- **008-A.** Gunakan satu origin pada pilot. Gunakan HTTP melalui HTTPS untuk akun, profil, riwayat, dan informasi kuota. Gunakan WSS untuk audio, transkrip, saran, dan status. Server GoTalk meneruskan audio ke Deepgram.
- **008-B.** Gunakan cookie sesi `HttpOnly`, `Secure`, dan `SameSite`. Validasi origin terhadap daftar yang diizinkan, sesi login, dan kepemilikan sesi wawancara pada koneksi WebSocket. Tutup koneksi saat logout atau ketika sesi kedaluwarsa sesuai ADR-005. Kunci API penyedia hanya berada di server.
- **008-C.** Jalankan M0 di lingkungan pengembangan. Untuk pilot, gunakan web dan API satu origin serta satu database dengan lingkungan uji dan pilot terpisah.

## Infrastruktur cloud — Proposed

Penyedia, wilayah, kapasitas, gateway, dan topologi deployment diputuskan saat dibutuhkan berdasarkan hasil M0. Implementasi cloud penuh mengikuti M4.
