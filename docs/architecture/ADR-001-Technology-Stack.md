---
document_id: ADR-001
title: Stack Teknologi GoTalk
version: 0.2.0
status: Draf
task_status: Dalam Proses
phase: P02 — Architecture Decision Records
owner: Pemilik Produk
created_at: 2026-12-07
updated_at: 2026-12-08
language: id
approved_at: null
dependencies:
  - ../product/P01-Approval.md
  - ../product/PRD-Master-GoTalk.md
  - ../product/Product-Roadmap.md
---

# ADR-001 — Stack Teknologi GoTalk

## Konteks

GoTalk memakai pendekatan web-first berdasarkan PV-R71. Cakupan awal mencakup latihan wawancara di GoTalk dan asistensi langsung berizin di Google Meet. Chrome di Windows menjadi target uji pertama. [Persetujuan P01](../product/P01-Approval.md) menyimpan jejak keputusan dan rujukan baseline awal.

## Daftar keputusan teknis

1. Tentukan bahasa, framework klien web, dan rancangan build yang sesuai untuk prototipe M0 dan MVP.
2. Tinjau batas tanggung jawab klien web, layanan server, serta koneksi streaming ke penyedia AI. Pemilihan penyedia dibahas pada ADR-003 dan rancangan audio browser pada ADR-002.
3. Gunakan bukti M0 untuk menyusun batas penerimaan serta kriteria peninjauan kembali stack.

## Bukti yang dibutuhkan pada M0

- Tunjukkan alur izin eksplisit sebelum menerima audio tab Meet serta izin mikrofon yang diperlukan untuk latihan atau analisis jawaban.
- Verifikasi hanya audio yang diperlukan masuk ke alur pemrosesan. Uji sumber yang salah, izin yang ditolak, dan berbagi yang dihentikan.
- Ukur waktu dari akhir pertanyaan hingga saran tampil, respons tampilan saat sesi, dan apakah pengguna tetap dapat mendengar panggilan.
- Catat kondisi uji, hasil, dan keterbatasan yang memengaruhi pilihan stack atau cakupan browser.

## Referensi

- [Persetujuan Perencanaan Produk](../product/P01-Approval.md)
- [PRD Master GoTalk](../product/PRD-Master-GoTalk.md)
- [Product Roadmap](../product/Product-Roadmap.md)
- [Screen sharing controls](https://developer.chrome.com/docs/web-platform/screen-sharing-controls)
- [MediaDevices.getDisplayMedia()](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getDisplayMedia)

## Riwayat perubahan

| Versi | Tanggal | Perubahan |
|---|---|---|
| 0.1.0 | 2026-12-07 | Buka draf ADR-001 setelah persetujuan P01 melalui PV-R70. |
| 0.2.0 | 2026-12-08 | Arahkan peninjauan ADR-001 ke stack web dan bukti M0 melalui PV-R71. |
