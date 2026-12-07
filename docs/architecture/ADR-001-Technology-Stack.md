---
document_id: ADR-001
title: Stack Teknologi GoTalk
version: 0.1.0
status: Draf
task_status: Dalam Proses
phase: P02 — Architecture Decision Records
owner: Pemilik Produk
created_at: 2026-12-07
updated_at: 2026-12-07
language: id
approved_at: null
dependencies:
  - ../product/P01-Approval.md
  - ../product/PRD-Master-GoTalk.md
  - ../product/Product-Roadmap.md
---

# ADR-001 — Stack Teknologi GoTalk

## Konteks

GoTalk memprioritaskan desktop Windows untuk persiapan, latihan, dan asistensi wawancara langsung yang diizinkan. P02 dimulai melalui PV-R70 dengan [baseline P01](../product/P01-Approval.md). ADR ini menyiapkan peninjauan bahasa, runtime, dan framework desktop untuk M0 dan pengembangan MVP.

## Usulan awal

Roadmap Notion mencatat C#, .NET, WPF, dan MVVM sebagai arah awal. Versi runtime, pilihan framework desktop, dan alternatif yang relevan dibahas dalam ADR ini. Pemisahan komponen aplikasi dibahas dalam ADR-006.

## Dasar evaluasi

- Integrasi alur audio dan tampilan saran untuk prototipe M0.
- Dukungan distribusi dan pembaruan aplikasi Windows.
- Kemudahan pengembangan, pengujian, dan pemeliharaan oleh pengelola proyek.
- Kesesuaian dengan batasan akses, privasi, dan retensi pada PRD Master.

## Keputusan yang perlu ditinjau

1. Bahasa, runtime, dan framework desktop yang akan diuji pada M0.
2. Alternatif yang perlu dibandingkan serta alasan memilih opsi yang akan diuji.
3. Bukti yang dikumpulkan pada M0 dan kondisi yang memicu peninjauan ulang pilihan.

Arsitektur audio, AI, penyimpanan, keamanan, dan cloud dibahas dalam ADR masing-masing.

## Referensi

- [Persetujuan Perencanaan Produk v1.0.0](../product/P01-Approval.md)
- [PRD Master GoTalk](../product/PRD-Master-GoTalk.md)
- [Product Roadmap](../product/Product-Roadmap.md)
- [GoTalk Master Development Roadmap](https://app.notion.com/p/423fea28236f81a182e6e898b4c12d48)

## Riwayat perubahan

| Versi | Tanggal | Perubahan |
|---|---|---|
| 0.1.0 | 2026-12-07 | Buka draf ADR-001 setelah persetujuan P01 melalui PV-R70. |
