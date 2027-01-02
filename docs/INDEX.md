# Indeks Dokumentasi GoTalk

Gunakan indeks ini untuk menemukan keputusan produk, rancangan teknis, panduan kerja, dan hasil uji GoTalk. [Roadmap Notion](https://app.notion.com/p/423fea28236f81a182e6e898b4c12d48) mencatat progres pekerjaan.

[Produk](#produk) · [Arsitektur](#arsitektur) · [ADR](#adr) · [UX](#ux) · [PRD](#prd) · [Engineering](#engineering) · [Validasi](#validasi) · [Riwayat](#riwayat-perencanaan)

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
| P04-04 · Navigasi | 30/30 awal, koreksi DI-I11 dan DI-I13, 40/40 PASS, 50 tes validator lulus | [Ringkasan](validation/P04-04/Summary.md) · [Matriks](validation/P04-04/Acceptance-Matrix.md) |
| P04-05 · Kontribusi | PR #2 terintegrasi, 40/40 PASS setelah CT-T13 | [Ringkasan](validation/P04-05/Summary.md) · [Matriks](validation/P04-05/Acceptance-Matrix.md) |
| P04-06 · Lingkungan | 60/60 teknis · PR #3 terintegrasi | [Ringkasan](validation/P04-06/Summary.md) · [Matriks](validation/P04-06/Acceptance-Matrix.md) |
| P04-07 · CI | Mode B · R3 | [Ringkasan](validation/P04-07/Summary.md) · [Matriks](validation/P04-07/Acceptance-Matrix.md) · [Kompatibilitas](validation/P04-07/Compatibility-Matrix.md) |

## Peta fase dan otoritas

P01 produk, P02 arsitektur dan P03 UX serta PRD sudah ditutup. P04-01 hingga P04-04 selesai. P04-05 terintegrasi, CT-T13 PASS menurut pemilik. P04-06 terintegrasi melalui PR #3. P04-07 menunggu review. Mulai dari [kebijakan dokumentasi](engineering/Documentation-Policy.md) untuk revisi dan [indeks validasi](validation/INDEX.md) untuk riwayat.

Ikuti mandat pemilik, keputusan produk, ADR, PRD, kebijakan engineering, hasil aktual, lalu ringkasan. [Register JSON](Document-Registry.json) menyimpan identitas dan relasi. Gunakan Git jika versi tidak tersedia. Unverified menandai bukti status yang belum lengkap. Infrastruktur cloud ADR-008 tetap Proposed.

Untuk menelusuri fitur, buka PRD Master, pilih PRD-M01 hingga M12 dan cocokkan kriteria modul dengan matriks P03. Untuk perubahan, perbarui register serta indeks terkait dan jalankan `node scripts/validate-docs.mjs --strict`.

## Pemeliharaan dan validasi otomatis

Cocokkan tabel kategori dengan [register](Document-Registry.json). Status dokumen tidak menyatakan kesiapan fitur. Sebelum staging jalankan `node scripts/validate-docs.mjs --strict --include-untracked`, setelah staging jalankan `node scripts/validate-docs.mjs --strict` lalu `node --test scripts/tests/validate-docs.test.mjs`. Lihat [prosedur revisi dan penutupan](engineering/Documentation-Policy.md#validasi-dan-penutupan).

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

## Navigasi

<!-- GOTALK:REGISTRY:START -->

| ID | Dokumen | Status dokumen |
|---|---|---|
| GOTALK-CONTRIBUTING | [Berkontribusi pada GoTalk](../CONTRIBUTING.md) | In Review |
| GOTALK-DOC-INDEX | [Indeks Dokumentasi GoTalk](INDEX.md) | In Review |
| DOC-REG | [Register dokumen](Document-Registry.json) | Unverified |
| AGENTS | [GoTalk — Instruksi utama Codex](../AGENTS.md) | Unverified |
| GOTALK-README | [GoTalk](../README.md) | Approved |

## ADR

| ID | Dokumen | Status dokumen |
|---|---|---|
| ADR-001 | [ADR-001 — Stack Teknologi GoTalk](architecture/ADR-001-Technology-Stack.md) | Approved |
| ADR-002 | [ADR-002 — Arsitektur Audio GoTalk](architecture/ADR-002-Audio-Architecture.md) | Approved |
| ADR-003 | [ADR-003 — Arsitektur AI GoTalk](architecture/ADR-003-AI-Architecture.md) | Approved |
| ADR-004 | [ADR-004 — Penyimpanan Data GoTalk](architecture/ADR-004-Data-Storage.md) | Approved |
| ADR-005 | [ADR-005 — Keamanan dan Privasi GoTalk](architecture/ADR-005-Security-Privacy.md) | Approved |
| ADR-006 | [ADR-006 — Arsitektur Aplikasi GoTalk](architecture/ADR-006-Application-Architecture.md) | Approved |
| ADR-007 | [ADR-007 — Penggunaan AI dan Pengelolaan Token GoTalk](architecture/ADR-007-AI-Usage-and-Token-Management.md) | Approved |
| ADR-008 | [ADR-008 — Arsitektur Cloud dan API GoTalk](architecture/ADR-008-Cloud-and-API-Architecture.md) | Approved |
| ADR-009 | [ADR-009 — Pengujian dan Observabilitas GoTalk](architecture/ADR-009-Testing-and-Observability.md) | Approved |

## Arsitektur

| ID | Dokumen | Status dokumen |
|---|---|---|
| DATA-MODEL-V1 | [Data Model v1 GoTalk](architecture/Data-Model-v1.md) | Approved |
| M0-ADR-REVIEW | [Review dan Persetujuan ADR M0 GoTalk](architecture/M0-ADR-Review.md) | Approved |
| SYSTEM-ARCHITECTURE | [System Architecture GoTalk](architecture/System-Architecture.md) | Approved |

## UX

| ID | Dokumen | Status dokumen |
|---|---|---|
| INFORMATION-ARCHITECTURE | [Arsitektur informasi GoTalk](design/Information-Architecture.md) | Approved |
| SESSION-STATES | [Status sesi untuk wireframe](design/Session-States.md) | Approved |
| USER-FLOW | [Alur Pengguna GoTalk](design/User-Flow.md) | Approved |
| UX-DESIGN-PRINCIPLES | [Prinsip desain UX GoTalk](design/UX-Design-Principles.md) | Approved |

## Engineering

| ID | Dokumen | Status dokumen |
|---|---|---|
| CI-TROUBLESHOOTING | [Diagnosis CI GoTalk](engineering/CI-Troubleshooting.md) | In Review |
| CONTINUOUS-INTEGRATION | [Integrasi berkelanjutan GoTalk](engineering/Continuous-Integration.md) | In Review |
| CREDENTIAL-MGMT | [Pengelolaan kredensial GoTalk](engineering/Credential-Management.md) | In Review |
| ENV-CONFIG | [Konfigurasi lingkungan GoTalk](engineering/Environment-Configuration.md) | In Review |
| CONTRIBUTION-WORKFLOW | [Alur kontribusi GoTalk](engineering/Contribution-Workflow.md) | In Review |
| CODEX-WORKFLOW | [Alur kerja Codex untuk GoTalk](engineering/Codex-Workflow.md) | Unverified |
| DOCUMENTATION-POLICY | [Kebijakan dokumentasi GoTalk](engineering/Documentation-Policy.md) | Unverified |
| P04-01-REPOSITORY | [P04-01 — Fondasi repository GoTalk](engineering/P04-01-Repository.md) | Unverified |
| P04-01A-RUNTIME-COMPATIBILITY | [P04-01A — Kompatibilitas runtime](engineering/P04-01A-Runtime-Compatibility.md) | Unverified |
| REPORTING-POLICY | [Kebijakan pelaporan GoTalk](engineering/Reporting-Policy.md) | Unverified |
| TECHNOLOGY-LIFECYCLE-POLICY | [Kebijakan siklus hidup teknologi GoTalk](engineering/Technology-Lifecycle-Policy.md) | Unverified |

## Milestone

| ID | Dokumen | Status dokumen |
|---|---|---|
| P03-VALIDATION-M0 | [P03 — Validasi akhir dan matriks M0](milestones/P03-Validation-M0.md) | Unverified |

## PRD

| ID | Dokumen | Status dokumen |
|---|---|---|
| PRD-M01 | [PRD-M01 — Audio Capture](modules/PRD-Audio-Capture.md) | Approved |
| PRD-M02 | [PRD-M02 — Audio Processing](modules/PRD-Audio-Processing.md) | Approved |
| PRD-M03 | [PRD-M03 — Speech-to-Text](modules/PRD-Speech-to-Text.md) | Approved |
| PRD-M04 | [PRD-M04 — Question Detection](modules/PRD-Question-Detection.md) | Approved |
| PRD-M05 | [PRD-M05 — AI Answer Engine](modules/PRD-AI-Answer-Engine.md) | Approved |
| PRD-M06 | [PRD-M06 — Context Engine](modules/PRD-Context-Engine.md) | Approved |
| PRD-M07 | [PRD-M07 — Knowledge Base](modules/PRD-Knowledge-Base.md) | Approved |
| PRD-M08 | [PRD-M08 — Interview Session](modules/PRD-Interview-Session.md) | Approved |
| PRD-M09 | [PRD-M09 — Translation](modules/PRD-Translation.md) | Approved |
| PRD-M10 | [PRD-M10 — AI Provider Manager](modules/PRD-AI-Provider-Manager.md) | Approved |
| PRD-M11 | [PRD-M11 — Privacy and Consent](modules/PRD-Privacy-and-Consent.md) | Approved |
| PRD-M12 | [PRD-M12 — AI Usage Manager](modules/PRD-AI-Usage-Manager.md) | Approved |

## Produk

| ID | Dokumen | Status dokumen |
|---|---|---|
| GOTALK-P01-01 | [Visi Produk — GoTalk](product/Product-Vision.md) | Approved |
| GOTALK-P01-02 | [Analisis Pasar & Pesaing — GoTalk](product/Market-Competitor-Analysis.md) | Approved |
| GOTALK-P01-03 | [Cakupan Produk MVP — GoTalk](product/Product-Scope-MVP.md) | Approved |
| GOTALK-P01-04 | [Biaya AI & Model Bisnis — GoTalk](product/AI-Cost-Business-Model.md) | Approved |
| GOTALK-P01-05 | [Daftar Risiko — GoTalk](product/Risk-Register.md) | Approved |
| GOTALK-P01-06 | [PRD Master GoTalk](product/PRD-Master-GoTalk.md) | Approved |
| GOTALK-P01-07 | [Product Roadmap GoTalk](product/Product-Roadmap.md) | Approved |
| GOTALK-P01-08 | [Persetujuan Perencanaan Produk GoTalk](product/P01-Approval.md) | Approved |
| GOTALK-P01-README | [Perencanaan Produk](product/README.md) | Draft |

## Pendukung

| ID | Dokumen | Status dokumen |
|---|---|---|
| GOTALK-P01-01-ASSUMPTIONS | [Daftar Asumsi Visi Produk](product/supporting/product-vision/Assumption-Register.md) | Draft |
| GOTALK-P01-01-DECISIONS | [Daftar Keputusan Visi Produk](product/supporting/product-vision/Decision-Register.md) | Approved |
| GOTALK-P01-01-REVIEWS | [Log Peninjauan Visi Produk](product/supporting/product-vision/Review-Log.md) | Draft |

## Template

| ID | Dokumen | Status dokumen |
|---|---|---|
| GOTALK-DOC-TEMPLATE | [Template dokumen](templates/Document-Template.md) | Draft |

## Validasi

| ID | Dokumen | Status dokumen |
|---|---|---|
| CM-P04-07 | [P04-07 — Matriks kompatibilitas](validation/P04-07/Compatibility-Matrix.md) | In Review |
| AM-P04-07 | [P04-07 — Matriks penerimaan](validation/P04-07/Acceptance-Matrix.md) | In Review |
| VAL-P04-07 | [P04-07 — Ringkasan validasi](validation/P04-07/Summary.md) | In Review |
| AM-P04-06 | [P04-06 — Matriks penerimaan](validation/P04-06/Acceptance-Matrix.md) | In Review |
| VAL-P04-06 | [P04-06 — Ringkasan validasi](validation/P04-06/Summary.md) | In Review |
| AM-P04-05 | [P04-05 — Matriks penerimaan](validation/P04-05/Acceptance-Matrix.md) | In Review |
| VAL-P04-05 | [P04-05 — Ringkasan validasi](validation/P04-05/Summary.md) | In Review |
| AM-P04-01 | [P04-01 — Matriks penerimaan](validation/P04-01/Acceptance-Matrix.md) | Unverified |
| AM-P04-01A | [P04-01A — Matriks penerimaan](validation/P04-01A/Acceptance-Matrix.md) | Unverified |
| AM-P04-02 | [P04-02 — Matriks penerimaan](validation/P04-02/Acceptance-Matrix.md) | Unverified |
| AM-P04-03 | [P04-03 — Matriks penerimaan teknis lokal](validation/P04-03/Acceptance-Matrix.md) | Unverified |
| AM-P04-04 | [P04-04 — Matriks penerimaan](validation/P04-04/Acceptance-Matrix.md) | Unverified |
| VAL-INDEX | [Validasi engineering GoTalk](validation/INDEX.md) | Unverified |
| VAL-P04-01 | [P04-01 — Ringkasan validasi](validation/P04-01/Summary.md) | Unverified |
| VAL-P04-01A | [P04-01A — Ringkasan validasi](validation/P04-01A/Summary.md) | Unverified |
| VAL-P04-02 | [P04-02 — Ringkasan validasi](validation/P04-02/Summary.md) | Unverified |
| VAL-P04-03 | [P04-03 — AGENTS.md dan tata kelola engineering Codex](validation/P04-03/Summary.md) | Unverified |
| VAL-P04-04 | [P04-04 — Ringkasan validasi](validation/P04-04/Summary.md) | Unverified |

<!-- GOTALK:REGISTRY:END -->
