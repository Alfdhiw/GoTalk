---
document_id: ADR-004
title: Penyimpanan Data GoTalk
version: 0.1.0
status: Draf
task_status: Dalam Proses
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

[PRD Master](../product/PRD-Master-GoTalk.md) membatasi riwayat penggunaan yang disimpan pada tanggal dan durasi. Hasil analitik mengikuti MVP-AN06–MVP-AN08, yang mengatur tanggal, jenis sesi, konteks pekerjaan, hasil analisis, serta penghapusan oleh pengguna. Pilihan penyimpanan permanen hasil analitik pada M0 masih dibahas.

## Keputusan terbuka

- Persistensi hasil analitik dan data operasional M0.
- Penyimpanan, akses, penghapusan, dan migrasi data untuk MVP.

## Referensi

- [ADR-002 — Arsitektur Audio](ADR-002-Audio-Architecture.md)
- [ADR-003 — Arsitektur AI](ADR-003-AI-Architecture.md)
