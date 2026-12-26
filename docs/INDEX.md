# Indeks Dokumentasi GoTalk

Gunakan indeks ini untuk menemukan keputusan produk, rancangan teknis, panduan kerja, dan hasil uji GoTalk. [Roadmap Notion](https://app.notion.com/p/423fea28236f81a182e6e898b4c12d48) mencatat progres pekerjaan.

## Mulai dari kebutuhan Anda

| Kebutuhan | Dokumen acuan |
|---|---|
| Menjalankan simulasi lokal | [README](../README.md) dan [struktur repository](engineering/P04-01-Repository.md) |
| Menentukan batas fitur | [Persetujuan P01](product/P01-Approval.md) dan [cakupan MVP](product/Product-Scope-MVP.md) |
| Memeriksa keputusan arsitektur | [Tinjauan ADR-001 hingga ADR-009](architecture/M0-ADR-Review.md), [arsitektur sistem](architecture/System-Architecture.md) dan [model data](architecture/Data-Model-v1.md) |
| Menelusuri kebutuhan per modul | [12 PRD dan 200 skenario M0](milestones/P03-Validation-M0.md). Skenario ini masih menunggu pengujian teknis. |
| Memulai tugas Codex | [Instruksi utama](../AGENTS.md) dan [alur kerja](engineering/Codex-Workflow.md) |
| Mengubah runtime atau dependensi | [Kebijakan siklus teknologi](engineering/Technology-Lifecycle-Policy.md) dan [hasil perbandingan runtime](engineering/P04-01A-Runtime-Compatibility.md) |
| Menyiapkan bukti pengujian | [Kebijakan pelaporan](engineering/Reporting-Policy.md) dan [hasil validasi P04](#validasi-p04) |

## Validasi P04

| Tahap | Hasil yang tercatat | Bukti |
|---|---|---|
| P04-01 · Struktur repository | 19/21 lulus pada uji awal. LV-02 dan LV-09 ditangani di P04-01A. | [Ringkasan](validation/P04-01/Summary.md) · [Matriks](validation/P04-01/Acceptance-Matrix.md) |
| P04-01A · Runtime dan format | 37/37 lulus setelah perbaikan. | [Ringkasan](validation/P04-01A/Summary.md) · [Matriks](validation/P04-01A/Acceptance-Matrix.md) |
| P04-02 · README | 16/16 lulus setelah pemeriksaan tampilan GitHub. | [Ringkasan](validation/P04-02/Summary.md) · [Matriks](validation/P04-02/Acceptance-Matrix.md) |
| P04-03 · Tata kelola Codex | 30/30 lulus pada validasi lokal. | [Ringkasan](validation/P04-03/Summary.md) · [Matriks](validation/P04-03/Acceptance-Matrix.md) |

## Riwayat perencanaan

**Bahasa dokumentasi default:** Bahasa Indonesia. Nama produk, ID, path, URL, dan istilah teknis standar dapat dipertahankan dalam bentuk aslinya.

**Persetujuan dokumentasi.** PV-R70 mencatat persetujuan awal P01. Pada 8 Desember 2026, PV-R71 menetapkan platform web-first dengan latihan dan Google Meet sebagai cakupan awal. Register di bawah mencatat versi pada tahap perencanaan. Seluruh 16 hipotesis berstatus Belum Divalidasi. Riwayat tersedia di [Log Peninjauan](product/supporting/product-vision/Review-Log.md).

**Urutan validasi:** perencanaan dan persetujuan final P01 → pengembangan aplikasi → riset langsung setelah aplikasi tersedia. Bukti langsung pengguna bukan prasyarat penutupan P01; kelengkapan perencanaan dan persetujuan eksplisit tetap diperlukan. Lihat [Visi Produk bagian 13.1](product/Product-Vision.md#131-urutan-perencanaan-pengembangan-dan-validasi). P01 selesai pada 7 Desember 2026. Baseline arsitektur P02 untuk M0 disetujui pada 14 Desember 2026. Lihat [System Architecture](architecture/System-Architecture.md), [Data Model v1](architecture/Data-Model-v1.md), dan [Review ADR M0](architecture/M0-ADR-Review.md).

## Status tugas P01

| Task | Nama | Status | Dokumen acuan |
|---|---|---|---|
| P01-01 | Visi Produk | Selesai — 2026-12-03 | [Visi Produk v1.4.0](product/Product-Vision.md), Disetujui |
| P01-02 | Analisis Pasar & Pesaing | Selesai — 2026-12-03 | [Analisis Pasar & Pesaing v1.1.7](product/Market-Competitor-Analysis.md), Disetujui |
| P01-03 | Cakupan Produk MVP | Selesai — 2026-12-04 | [Cakupan Produk MVP v1.1.0](product/Product-Scope-MVP.md), Disetujui |
| P01-04 | Biaya AI & Model Bisnis | Selesai — 2026-12-06 | [Biaya AI & Model Bisnis v1.1.0](product/AI-Cost-Business-Model.md), Disetujui |
| P01-05 | Daftar Risiko | Selesai — 2026-12-07 | [Daftar Risiko v1.0.1](product/Risk-Register.md), Disetujui |
| P01-06 | PRD Master GoTalk | Selesai — 2026-12-07 | [PRD Master GoTalk v1.2.0](product/PRD-Master-GoTalk.md), Disetujui |
| P01-07 | Product Roadmap | Selesai — 2026-12-07 | [Product Roadmap v1.1.1](product/Product-Roadmap.md), Disetujui |
| P01-08 | Persetujuan Perencanaan Produk | Selesai — 2026-12-07 | [P01-Approval v1.1.1](product/P01-Approval.md), Disetujui |

## Register awal P01 dan P02

| ID Dokumen | Nama dokumen | Lokasi file | Versi | Status | Fase | Dependensi |
|---|---|---|---|---|---|---|
| GOTALK-README | Ringkasan Proyek | [../README.md](../README.md) | — | [Diterima](validation/P04-02/Summary.md) | P04-02 | Tidak ada |
| GOTALK-DOC-INDEX | Indeks Dokumentasi | [INDEX.md](INDEX.md) | — | Dalam peninjauan | P04-04 | Tidak ada |
| GOTALK-P01-README | Perencanaan Produk | [product/README.md](product/README.md) | 1.0.0 | Draf | P01 | [Visi Produk](product/Product-Vision.md); [Analisis Pasar & Pesaing](product/Market-Competitor-Analysis.md); [Cakupan Produk MVP](product/Product-Scope-MVP.md); [Biaya AI & Model Bisnis](product/AI-Cost-Business-Model.md) |
| GOTALK-P01-01 | Visi Produk | [product/Product-Vision.md](product/Product-Vision.md) | 1.4.0 | Disetujui | P01 | [Daftar Keputusan](product/supporting/product-vision/Decision-Register.md); [Daftar Asumsi](product/supporting/product-vision/Assumption-Register.md); [Log Peninjauan](product/supporting/product-vision/Review-Log.md) |
| GOTALK-P01-01-DECISIONS | Daftar Keputusan | [product/supporting/product-vision/Decision-Register.md](product/supporting/product-vision/Decision-Register.md) | 1.2.0 | Disetujui | P01 | [Visi Produk](product/Product-Vision.md) |
| GOTALK-P01-01-ASSUMPTIONS | Daftar Asumsi | [product/supporting/product-vision/Assumption-Register.md](product/supporting/product-vision/Assumption-Register.md) | 0.4.7 | Draf | P01 | [Visi Produk](product/Product-Vision.md) |
| GOTALK-P01-01-REVIEWS | Log Peninjauan | [product/supporting/product-vision/Review-Log.md](product/supporting/product-vision/Review-Log.md) | 1.72.0 | Draf | P01 | [Visi Produk](product/Product-Vision.md) |
| GOTALK-DOC-TEMPLATE | Template Dokumen | [templates/Document-Template.md](templates/Document-Template.md) | 0.1.0 | Draf | P01 | Tidak ada |
| GOTALK-P01-02 | Analisis Pasar & Pesaing | [product/Market-Competitor-Analysis.md](product/Market-Competitor-Analysis.md) | 1.1.7 | Disetujui | P01 | [Visi Produk](product/Product-Vision.md); [Daftar Keputusan](product/supporting/product-vision/Decision-Register.md); [Daftar Asumsi](product/supporting/product-vision/Assumption-Register.md) |
| GOTALK-P01-03 | Cakupan Produk MVP | [product/Product-Scope-MVP.md](product/Product-Scope-MVP.md) | 1.1.0 | Disetujui | P01 | [Visi Produk](product/Product-Vision.md); [Analisis Pasar & Pesaing](product/Market-Competitor-Analysis.md); [Daftar Keputusan](product/supporting/product-vision/Decision-Register.md); [Daftar Asumsi](product/supporting/product-vision/Assumption-Register.md) |
| GOTALK-P01-04 | Biaya AI & Model Bisnis | [product/AI-Cost-Business-Model.md](product/AI-Cost-Business-Model.md) | 1.1.0 | Disetujui | P01 | [Visi Produk](product/Product-Vision.md); [Analisis Pasar & Pesaing](product/Market-Competitor-Analysis.md); [Cakupan Produk MVP](product/Product-Scope-MVP.md); [Daftar Asumsi](product/supporting/product-vision/Assumption-Register.md); [Log Peninjauan](product/supporting/product-vision/Review-Log.md); [PRD Master](product/PRD-Master-GoTalk.md) |
| GOTALK-P01-05 | Daftar Risiko | [product/Risk-Register.md](product/Risk-Register.md) | 1.0.1 | Disetujui | P01 | P01-01 hingga P01-04 |
| GOTALK-P01-06 | PRD Master GoTalk | [product/PRD-Master-GoTalk.md](product/PRD-Master-GoTalk.md) | 1.2.0 | Disetujui | P01 | P01-01 hingga P01-05 |
| GOTALK-P01-07 | Product Roadmap | [product/Product-Roadmap.md](product/Product-Roadmap.md) | 1.1.1 | Disetujui | P01 | P01-06 |
| GOTALK-P01-08 | Persetujuan Perencanaan Produk | [product/P01-Approval.md](product/P01-Approval.md) | 1.1.1 | Disetujui | P01 | P01-01 hingga P01-07 |
| ADR-001 | Stack Teknologi | [architecture/ADR-001-Technology-Stack.md](architecture/ADR-001-Technology-Stack.md) | 1.0.0 | Disetujui | P02 | [Persetujuan P01](product/P01-Approval.md) |
| ADR-002 | Arsitektur Audio | [architecture/ADR-002-Audio-Architecture.md](architecture/ADR-002-Audio-Architecture.md) | 1.0.0 | Disetujui | P02 | [ADR-001](architecture/ADR-001-Technology-Stack.md); [PRD Master](product/PRD-Master-GoTalk.md) |
| ADR-003 | Arsitektur AI | [architecture/ADR-003-AI-Architecture.md](architecture/ADR-003-AI-Architecture.md) | 1.0.0 | Disetujui | P02 | [ADR-002](architecture/ADR-002-Audio-Architecture.md) |

## P03 — Selesai pada 21 Desember 2026

[Validasi akhir dan matriks 200 skenario M0](milestones/P03-Validation-M0.md) memuat tautan 12 PRD dan wireframe. Pengujian teknis menunggu M0.
