---
document_id: ADR-004
title: Penyimpanan Data GoTalk
version: 1.0.0
status: Disetujui
task_status: Selesai
approved_at: 2026-12-14
updated_at: 2026-12-14
---

# ADR-004 — Penyimpanan Data GoTalk

## Keputusan yang disetujui untuk M0

Pada 14 Desember 2026, Pemilik Produk menyetujui penyimpanan audio mentah dan transkrip lengkap wawancara langsung hanya di memori dalam GoTalk.

- Browser menahan potongan audio di memori selama pengiriman. Server meneruskan audio ke Deepgram dan menahan transkrip lengkap di memori selama sesi untuk saran dan analisis penutupan.
- Audio mentah dan transkrip lengkap tidak ditulis ke database, penyimpanan browser, berkas, atau log.
- Saat sesi ditutup, hentikan pengambilan audio, lakukan analisis dari konteks sementara yang tersedia secara sah, dan lepaskan data mentah serta transkrip lengkap saat sesi berakhir, termasuk jika analisis gagal. Jika analisis gagal, tampilkan “Analisis tidak tersedia” sesuai PRD-07.
- Restart server menghilangkan konteks sementara. Akibatnya analisis bisa tidak tersedia. M0 menggunakan rekaman simulasi. Verifikasi ketentuan retensi Deepgram sebelum menggunakan audio wawancara nyata.

## Batas penyimpanan setelah sesi

[PRD Master](../product/PRD-Master-GoTalk.md) membatasi riwayat penggunaan yang disimpan pada tanggal dan durasi. Hasil analitik mengikuti MVP-AN06–MVP-AN08, yang mengatur tanggal, jenis sesi, konteks pekerjaan, hasil analisis, serta penghapusan oleh pengguna. 
### Hasil analisis M0 dan riwayat MVP

Pemilik Produk menyetujui bahwa pada M0, hasil analisis hanya tampil setelah sesi selesai dan tersedia sampai halaman hasil ditutup atau dimuat ulang. Prototipe tidak menyimpan hasil analisis secara permanen.

Pada MVP, hasil analitik disimpan agar pemilik akun dapat membuka kembali riwayat setelah meninggalkan halaman atau masuk kembali. Simpan tanggal, jenis sesi, konteks pekerjaan, dan hasil analisis sesuai MVP-AN06. Hasil tersedia sampai dihapus oleh pengguna, per sesi atau untuk seluruh riwayat, sesuai MVP-AN07–MVP-AN08. Audio mentah dan transkrip lengkap tidak disimpan sebagai bagian dari riwayat analitik.

## Penyimpanan dan penghapusan yang disetujui

- **004-A.** Simpan ringkasan teknis lokal M0 berisi mode uji, durasi, latensi per tahap, status, dan kategori kegagalan. Kecualikan audio, transkrip, identitas kandidat, dan hasil analisis pribadi.
- **004-B.** Gunakan PostgreSQL di server untuk akun, profil hasil ekstraksi, kuota, dan analitik MVP. Gunakan migrasi skema berversi. Penyimpanan browser dibatasi pada preferensi tampilan yang tidak sensitif.
- **004-C.** Penghapusan analitik menghilangkan data dari akses akun dan perhitungan tren. Terapkan kembali penghapusan setelah pemulihan backup sebelum membuka akses. Tetapkan masa simpan backup sebelum pilot setelah menilai hosting dan prosedur pemulihan.

## Referensi

- [ADR-002 — Arsitektur Audio](ADR-002-Audio-Architecture.md)
- [ADR-003 — Arsitektur AI](ADR-003-AI-Architecture.md)
