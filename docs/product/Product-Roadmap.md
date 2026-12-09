---
document_id: GOTALK-P01-07
title: Product Roadmap GoTalk
version: 1.1.1
status: Disetujui
task_status: Selesai
approved_at: 2026-12-08
completed_at: 2026-12-07
started_at: 2026-12-07
owner: Pemilik Produk
---

# Product Roadmap GoTalk

GoTalk memprioritaskan latihan di website dan asistensi berizin di Google Meet sesuai PV-R71. Roadmap ini menerjemahkan [PRD Master](PRD-Master-GoTalk.md) ke urutan pengembangan dan kriteria keluar tiap fase. Tanggal rilis mengikuti kesiapan setiap fase.

## Fase dan kriteria keluar

| Fase | Dependensi | Hasil dan cakupan | Kriteria keluar |
|---|---|---|---|
| P01 — Product Planning | — | Visi, riset pasar, cakupan, biaya, risiko, PRD Master, roadmap dan catatan persetujuan | Baseline dan risiko terbuka ditinjau pada P01-08 serta disetujui Pemilik Produk. |
| P02 — Architecture Decision Records | P01 | ADR untuk web, audio browser, layanan AI, data, identitas, keamanan, biaya dan operasional | Pilihan dan konsekuensi teknis yang diperlukan untuk M0 terdokumentasi. |
| P03 — UX Awal & PRD Modul Inti | P01, P02 | Alur dan wireframe inti, spesifikasi modul wawancara dan akun, serta rencana uji | Alur mulai hingga akhir sesi, izin, aksesibilitas, status gagal dan sumber acuan kebutuhan dapat ditelusuri. |
| P04 — Repository & Engineering Governance | P02, P03 | Aturan pengerjaan, pemeriksaan kualitas, CI, pengelolaan rahasia, dan dokumen M0 | Pemeriksaan proyek dan matriks pengujian M0 siap digunakan. |
| M0 — Technical Proof of Concept | P01–P04 | Prototipe Chrome di Windows untuk audio tab Google Meet berizin, transkripsi, deteksi pertanyaan, dan saran berbasis fakta. Uji juga mikrofon untuk latihan. | Buktikan audio berasal dari tab yang dipilih dan panggilan tetap terdengar. Ukur latensi dari akhir pertanyaan hingga saran tampil, serta respons UI. Catat kualitas, biaya, kondisi gagal dan retensi. Tetapkan batas penerimaan teknis dari bukti sebelum M1. |
| P05 — Finalisasi UI/UX | M0 | Prototipe dan spesifikasi UI web yang sesuai kemampuan teknis | Tampilan wawancara, latihan, izin, gangguan dan kontrol sesi dapat diuji dari desain. |
| M1 — Web Application Core | M0, P05 | Klien web, navigasi, izin audio browser, pengelolaan sesi dan penanganan koneksi | Alur dasar web stabil pada browser, perangkat, dan kondisi uji yang dipilih. |
| M2 — AI Interview Copilot | M1 | Profil dan CV, persiapan, wawancara langsung berizin di Google Meet, Jawaban Hibrida dan penilaian manfaat | Alur wawancara lulus uji dari konfirmasi izin sampai akhir sesi, termasuk batas penggunaan dan penghapusan audio serta transkrip lengkap. |
| M3 — Interview Practice & Analytics | M2 | Latihan AI, umpan balik, rubrik, dan analitik yang memisahkan sesi latihan dari wawancara langsung | Uji latihan, penyambungan ulang, analisis, penghapusan, dan akses data milik sendiri. Penjelasan skor tersedia untuk hasil yang memenuhi syarat. |
| M4 — Cloud Backend & Monetization | M2 untuk integrasi awal, M3 untuk pilot lengkap | Akun, email verifikasi dan pemulihan, kredensial penyedia, kuota, anggaran, statistik pilot, dan kesiapan transaksi | Pilot gratis dapat dibuka setelah fitur inti M2–M4 siap dan peserta dapat membuka situs web uji. Pembukaan penjualan mengikuti hasil validasi dan aturan bisnis. |
| M5 — Production & Distribution | M1–M4 | Deployment web, dukungan, keamanan, pemantauan dan pemulihan rilis | Distribusi, privasi, dukungan dan pemulihan siap. Hasil pilot ditinjau dan temuan yang menghalangi rilis umum ditangani. |
| M6 — Advanced Development | M5, validasi pasar | Evaluasi perluasan browser atau platform, Zoom, AI, dan opsi bisnis lanjutan | Prioritas ditetapkan berdasarkan bukti penggunaan, kebutuhan dan biaya. |

## Prioritas dan urutan uji coba

Pilot gratis dibuka setelah fitur wawancara, latihan, akun, kuota, dan kendali anggaran siap. Pemilik Produk menggunakan hasil pilot untuk memutuskan kapan uji penjualan berbayar dapat dimulai. Keputusan ini disetujui melalui PV-R65.

1. Selesaikan persetujuan P01, lalu uji kelayakan teknis pada M0. Gunakan hasil pengukuran untuk mematangkan desain dan rencana implementasi.
2. Bangun alur wawancara dan latihan serta analitiknya. Sebelum pilot gratis dibuka, siapkan pendaftaran umum, verifikasi email, pemulihan kata sandi, pemisahan akses akun, kuota satu kali, pemeriksaan anggaran bulanan, dan situs web uji yang dapat diakses peserta.
3. Buka pilot gratis setelah fitur inti M2–M4 siap dan peserta dapat membuka situs web uji (PV-R67, PV-R71). Lakukan riset langsung saat pilot berjalan. Pantau respons penilaian, kualitas saran, gangguan, dan biaya aktual. Tinjau ketiga dasar evaluasi kesiapan penjualan di bawah.
4. Uji penawaran berbayar setelah pengalaman inti diuji, dengan aturan evaluasi gelombang awal 1 Month Pass dan penahanan penjualan dari [Biaya AI & Model Bisnis](AI-Cost-Business-Model.md). Pembayaran dan penagihan masuk pekerjaan komersialisasi sesuai PV-R08. Perubahan cakupan MVP mengikuti PV-R43.

M5 menggunakan temuan pilot untuk menyiapkan rilis umum (PV-R67).

## Evaluasi kesiapan uji penjualan berbayar

PV-R66 menetapkan dasar evaluasi hasil pilot gratis.

- **Manfaat bagi pengguna** diukur dari apakah peserta merasa terbantu saat wawancara dan latihan.
- **Keandalan aplikasi** ditinjau dari perbaikan dan hasil pengujian ulang gangguan yang membuat sesi gagal.
- **Biaya aktual** dihitung per sesi wawancara dan latihan, lalu diproyeksikan terhadap harga uji yang disepakati.

Pemilik Produk meninjau ketiga dasar evaluasi untuk memutuskan kesiapan uji penjualan berbayar. Target angka ditetapkan setelah data pilot terkumpul.

## Penyelarasan dan tindak lanjut

- Checklist M3 di [Notion](https://app.notion.com/p/423fea28236f81a182e6e898b4c12d48) mengikuti PV-R35 dan PV-R46. Audio mentah dan transkrip lengkap wawancara langsung dihapus saat sesi berakhir. Riwayat dan analitik mengikuti aturan data dalam [PRD Master](PRD-Master-GoTalk.md#analitik-dan-siklus-hidup-data).
- [Persetujuan P01](P01-Approval.md) mencatat baseline dan perubahan platform yang disetujui melalui PV-R71. Validasi langsung dan target berbasis data mengikuti hasil pilot sebagaimana diatur dalam [Visi Produk](Product-Vision.md#131-urutan-perencanaan-pengembangan-dan-validasi).

| Versi | Tanggal | Perubahan |
|---|---|---|
| 0.1.0 | 2026-12-07 | Draf awal fase, dependensi, prioritas, dan kriteria keluar melalui PV-R64. |
| 0.2.0 | 2026-12-07 | Catat persetujuan urutan pilot gratis dan uji penjualan berbayar melalui PV-R65. |
| 0.3.0 | 2026-12-07 | Catat dasar evaluasi kesiapan uji penjualan berbayar melalui PV-R66. |
| 0.4.0 | 2026-12-07 | Catat penempatan pilot gratis dan penggunaan hasilnya pada M5 melalui PV-R67. |
| 1.0.0 | 2026-12-07 | Setujui Product Roadmap, selaraskan checklist M3 di Notion, dan tutup P01-07 melalui PV-R68. |
| 1.1.0 | 2026-12-08 | Selaraskan M0, pengembangan MVP, pilot dan distribusi dengan arah web-first melalui PV-R71. |
| 1.1.1 | 2026-12-09 | Perbarui rujukan ke PRD Master yang memuat keputusan izin mikrofon PV-R77. |
