---
document_id: ADR-005
title: Keamanan dan Privasi GoTalk
version: 1.0.0
status: Disetujui
task_status: Selesai
approved_at: 2026-12-14
---

# ADR-005 — Keamanan dan Privasi GoTalk

## Persetujuan konteks sesi

Pengguna dapat mengaktifkan **Gunakan jawaban saya sebagai konteks saran AI** secara terpisah per sesi saat mikrofon analisis aktif. Pilihan ini awalnya nonaktif. Saat dicabut, keluarkan fakta yang hanya bersumber dari mikrofon beserta turunannya dari konteks saran. Pertanyaan wawancara berasal dari tab Meet. Lihat [PRD-M06](../modules/PRD-Context-Engine.md).

## Konteks

Keputusan arsitektur P02 untuk prototipe M0 dan persiapan MVP serta pilot GoTalk. Cakupan fitur dan tahapan mengikuti [PRD Master](../product/PRD-Master-GoTalk.md) dan [Product Roadmap](../product/Product-Roadmap.md).

## Keputusan yang disetujui

- **005-A.** Gunakan rekaman simulasi pada M0. Sebelum pilot, verifikasi retensi dan penggunaan data pada setiap penyedia AI yang menerima isi sesi. Sebelum berbagi audio tab pada setiap wawancara langsung, minta konfirmasi bahwa asistensi diizinkan. Mikrofon kandidat tetap opsional.
- **005-B.** Wajibkan HTTPS/WSS pada jalur browser–GoTalk dan TLS dengan validasi sertifikat pada jalur GoTalk–Deepgram. Aktifkan HSTS di domain pilot. Gunakan sesi cookie dan validasi WebSocket pada ADR-008. Ikat koneksi ke sesi wawancara milik akun, periksa otorisasi tindakan, dan tutup koneksi saat logout atau kedaluwarsa. Simpan kunci penyedia di server. Terapkan MFA untuk pengelola yang punya akses infrastruktur atau kredensial. Enkripsi database dan backup, periksa kepemilikan profil dan analitik di server, gunakan `Cache-Control: no-store` untuk respons sensitif, dan kecualikan payload sensitif dari log. Akses pengelola pilot terbatas pada statistik operasional. MFA akun infrastruktur dan otorisasi diterapkan sebelum pilot. mTLS tidak menjadi persyaratan peserta pilot.
- **005-C.** Hapus CV asli setelah ekstraksi berhasil. Jika gagal, hapus salinan sementara dan minta unggah ulang. Pemilik akun bisa mengedit dan menghapus profil hasil ekstraksi. Siapkan pencabutan dan rotasi kredensial sebelum pilot.

Verifikasi bahwa akses lintas akun gagal, koneksi dari origin lain ditolak, dan logout menutup koneksi aktif.
