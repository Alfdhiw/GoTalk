---
title: Data Model v1 GoTalk
version: 1.0.0
status: Disetujui
approved_at: 2026-12-14
---

# Data Model v1 GoTalk

## Model sementara M0 (DM-01)

| Entitas | Data minimum dan relasi |
|---|---|
| Session | ID, mode, status, waktu mulai, status akses audio. Memiliki nol atau lebih sumber audio aktif. |
| AudioSource | ID sesi, jenis sumber tab atau mikrofon, dan nomor urut potongan audio. |
| TranscriptSegment | ID segmen, ID sesi dan sumber, teks, status final, dan penanda waktu. |
| DetectedQuestion | ID pertanyaan, ID sesi, referensi segmen, teks, dan waktu deteksi. |
| Suggestion | ID saran, ID pertanyaan, isi, waktu tersedia dan penanda waktu tampil untuk mengukur latensi. |
| Hasil analisis | Hasil penutupan sesi atau status tidak tersedia. Tersedia di halaman hasil sampai ditutup atau dimuat ulang. |

Segmen, pertanyaan, jawaban yang berasal dari sumber sah, dan saran hanya menjadi konteks sementara. Lepaskan audio mentah dan transkrip lengkap saat sesi berakhir, termasuk ketika analisis gagal. Ringkasan teknis lokal mengikuti ADR-004.

## Model logis PostgreSQL untuk MVP (DM-02 sampai DM-04)

| Entitas | Kepemilikan, relasi dan cakupan |
|---|---|
| Akun | Satu akun memiliki profil kandidat, sesi penggunaan, hasil analitik dan data kuota miliknya. |
| Profil Kandidat | Milik satu akun. Menyimpan hasil ekstraksi yang dapat ditinjau, diedit dan dihapus oleh pemilik. |
| Sesi Penggunaan | Milik satu akun. Riwayat penggunaan yang ditampilkan memuat tanggal dan durasi. |
| Hasil Analitik | Milik satu akun. Menyimpan tanggal, jenis sesi, konteks pekerjaan dan hasil analisis sesuai MVP-AN06. |
| Kuota dan Catatan Penggunaan | Milik satu akun. Simpan status jatah dan catatan teknis pemakaian yang diperlukan untuk deduplikasi dan pemeriksaan kuota. |

Gunakan ID teknis untuk relasi dan pemeriksaan akses. Audio mentah, transkrip lengkap dan jawaban lengkap dikecualikan dari riwayat. Gunakan transaksi dan ID perintah unik saat sesi berhasil dimulai agar pengiriman ulang tidak memakai kuota dua kali. Pemilik dapat membuka kembali hasil analitik dan menghapusnya per sesi atau seluruh riwayat. Keluarkan data yang dihapus dari tren dan terapkan kembali penghapusan saat memulihkan backup sebelum membuka akses.

Persetujuan v1 mencakup entitas, relasi, kepemilikan dan siklus hidup data. Tipe kolom, indeks, skema skor, retensi backup, dan migrasi dirinci saat modul terkait diimplementasikan.

- [ADR-004](ADR-004-Data-Storage.md)
- [PRD Master](../product/PRD-Master-GoTalk.md)
