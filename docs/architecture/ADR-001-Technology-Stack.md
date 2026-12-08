---
document_id: ADR-001
title: Stack Teknologi GoTalk
version: 1.0.0
status: Disetujui
task_status: Selesai
phase: P02 — Architecture Decision Records
owner: Pemilik Produk
created_at: 2026-12-07
updated_at: 2026-12-08
language: id
approved_at: 2026-12-08
approved_by: Pemilik Produk
completed_at: 2026-12-08
dependencies:
  - ../product/P01-Approval.md
  - ../product/PRD-Master-GoTalk.md
  - ../product/Product-Roadmap.md
---

# ADR-001 — Stack Teknologi GoTalk

## Konteks

GoTalk memakai pendekatan web-first berdasarkan PV-R71. Cakupan awal mencakup latihan wawancara di GoTalk dan asistensi langsung berizin di Google Meet. Chrome di Windows menjadi target uji pertama. [Persetujuan P01](../product/P01-Approval.md) menyimpan jejak keputusan dan rujukan baseline awal.

Pemilik Produk mengesahkan ADR ini sebagai acuan stack prototipe M0 melalui PV-R76 pada 8 Desember 2026. P02 berlanjut dengan [ADR-002 — Arsitektur Audio](ADR-002-Audio-Architecture.md).

## Klien web M0

Pemilik Produk menyetujui TypeScript, React, dan Vite sebagai stack klien web M0. Prototipe memakai satu halaman untuk status izin dan audio, transkrip, serta saran wawancara. Gunakan TypeScript sebagai bahasa, React untuk antarmuka, dan Vite untuk pengembangan serta build. Persetujuan ini dicatat melalui PV-R72.

## Server M0

Pemilik Produk menyetujui Node.js LTS dan TypeScript sebagai stack server M0. Server prototipe mengelola sesi, meneruskan audio ke penyedia transkripsi, dan mengukur latensi. Klien dan server dapat berbagi definisi tipe pesan sesi. Persetujuan dicatat melalui PV-R74. Versi mayor Node.js mengikuti pilihan rilis LTS saat proyek M0 disiapkan dan dicatat pada konfigurasi build.

## Jalur streaming audio M0

**Browser → server GoTalk → penyedia transkripsi** disetujui melalui PV-R73. Browser mengirim audio dari tab Google Meet yang dipilih untuk wawancara berizin atau dari mikrofon untuk latihan. Jika analisis jawaban kandidat memerlukan mikrofon saat wawancara, izin terpisah mengikuti PRD Master.

Server meneruskan audio selama sesi aktif, menghentikan penerusan saat sesi berakhir, dan mencatat waktu per tahap. Kunci API utama hanya dapat diakses oleh layanan server yang berwenang sesuai PRD-04. Penghapusan audio mentah dan transkrip lengkap mengikuti PRD Master.

## Koneksi klien dan server M0

Pemilik Produk menyetujui WebSocket untuk koneksi antara browser dan server GoTalk di M0. Browser mengirim potongan audio. Server mengirim kembali transkrip, saran, dan status sesi melalui koneksi yang sama. M0 menguji antrean audio saat jaringan melambat dan perilaku sesi saat koneksi putus. Persetujuan dicatat melalui PV-R75.

## Tindak lanjut P02 dan M0

1. Rinci rancangan audio browser pada [ADR-002](ADR-002-Audio-Architecture.md) dan pemilihan penyedia AI pada ADR-003.
2. Gunakan bukti M0 untuk menetapkan batas penerimaan dan menilai kesiapan stack untuk MVP.

## Bukti yang dibutuhkan pada M0

- Tunjukkan alur izin eksplisit sebelum menerima audio tab Meet serta izin mikrofon yang diperlukan untuk latihan atau analisis jawaban.
- Verifikasi hanya audio yang diperlukan masuk ke alur pemrosesan. Uji sumber yang salah, izin yang ditolak, dan berbagi yang dihentikan.
- Ukur waktu dari akhir pertanyaan hingga saran tampil, latensi tiap tahap termasuk penerusan audio di server, respons tampilan, dan apakah pengguna tetap dapat mendengar panggilan.
- Verifikasi bahwa server berhenti meneruskan audio saat sesi berakhir.
- Uji antrean potongan audio saat jaringan melambat serta status dan pemulihan sesi saat koneksi terputus sesuai PRD Master.
- Catat kondisi uji, hasil, dan keterbatasan yang memengaruhi pilihan stack atau cakupan browser.

## Referensi

- [Persetujuan Perencanaan Produk](../product/P01-Approval.md)
- [PRD Master GoTalk](../product/PRD-Master-GoTalk.md)
- [Product Roadmap](../product/Product-Roadmap.md)
- [Screen sharing controls](https://developer.chrome.com/docs/web-platform/screen-sharing-controls)
- [MediaDevices.getDisplayMedia()](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getDisplayMedia)
- [WebSocket API](https://developer.mozilla.org/en-US/docs/Web/API/WebSocket)

## Riwayat perubahan

| Versi | Tanggal | Perubahan |
|---|---|---|
| 0.1.0 | 2026-12-07 | Buka draf ADR-001 setelah persetujuan P01 melalui PV-R70. |
| 0.2.0 | 2026-12-08 | Arahkan peninjauan ADR-001 ke stack web dan bukti M0 melalui PV-R71. |
| 0.3.0 | 2026-12-08 | Catat persetujuan TypeScript, React, dan Vite untuk klien web M0 melalui PV-R72. |
| 0.4.0 | 2026-12-08 | Catat persetujuan server GoTalk sebagai perantara audio M0 melalui PV-R73. |
| 0.5.0 | 2026-12-08 | Catat persetujuan Node.js LTS dan TypeScript untuk server M0 melalui PV-R74. |
| 0.6.0 | 2026-12-08 | Catat persetujuan WebSocket untuk koneksi browser dan server M0 melalui PV-R75. |
| 1.0.0 | 2026-12-08 | Sahkan stack prototipe M0 dan mulai pembahasan ADR-002 melalui PV-R76. |
