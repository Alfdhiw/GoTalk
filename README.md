# GoTalk

GoTalk adalah aplikasi web untuk persiapan, latihan, dan asistensi wawancara kerja dengan AI ketika diizinkan. Cakupan awal mencakup latihan di GoTalk dan wawancara langsung di Google Meet, dengan Chrome di Windows sebagai target uji pertama.

- **Fase saat ini** — P02 · Architecture Decision Records
- **Pekerjaan aktif** — [ADR-002 · Arsitektur Audio](docs/architecture/ADR-002-Audio-Architecture.md), Draf
- **Stack prototipe M0** — [ADR-001 v1.0.0](docs/architecture/ADR-001-Technology-Stack.md), Disetujui melalui PV-R76
- **Baseline produk** — [Persetujuan P01 v1.1.0](docs/product/P01-Approval.md), termasuk perubahan web-first melalui PV-R71
- **Roadmap:** [Master Development Roadmap](https://app.notion.com/p/423fea28236f81a182e6e898b4c12d48)
- **Dokumentasi:** [Indeks Dokumentasi](docs/INDEX.md)

P01-01 telah ditutup atas instruksi Pemilik Produk melalui PV-R03 di [Log Peninjauan](docs/product/supporting/product-vision/Review-Log.md). [Visi Produk v1.4.0](docs/product/Product-Vision.md) mencatat arah platform web-first melalui PV-R71, dengan penjabaran PV-D07 pada MVP-D02 melalui PV-R07. PV-D09 mengukur manfaat GoTalk setelah wawancara selesai, tanpa memasukkan hasil wawancara.

[P01-02 — Analisis Pasar & Pesaing](docs/product/Market-Competitor-Analysis.md) versi 1.1.7 memakai temuan publik yang disetujui melalui PV-R04 pada 3 Desember 2026, dengan hasil riset publik serta keterbatasan bukti yang diterima Pemilik Produk. Riset langsung dilakukan setelah aplikasi tersedia, pada lulusan baru perguruan tinggi di Indonesia yang belum pernah wawancara kerja. Fokus utama adalah masalah pengguna; pendalaman pembeda memprioritaskan konteks lulusan baru Indonesia dan keterbacaan Jawaban Hibrida.

P01 ditutup melalui PV-R70. Urutan validasi tetap mengikuti PV-R05. Riset langsung dilakukan setelah aplikasi tersedia. Acuan lengkap tersedia di [Visi Produk bagian 13.1](docs/product/Product-Vision.md#131-urutan-perencanaan-pengembangan-dan-validasi).

[P01-03 — Cakupan Produk MVP](docs/product/Product-Scope-MVP.md) v1.1.0 mencatat cakupan awal web yang disetujui melalui PV-R71 setelah tugas P01-03 ditutup melalui PV-R10. Empat belas kemampuan, enam keputusan cakupan, dan sepuluh aturan analitik tetap berlaku. [Biaya AI & Model Bisnis v1.1.0](docs/product/AI-Cost-Business-Model.md) menetapkan lima pengguna aktif per bulan sebagai skenario simulasi dan Rp500.000 per bulan sebagai batas kas pilot. Pilot memakai pendaftaran umum dan kuota gratis sekali per akun terverifikasi yang berlaku sampai habis sesuai PV-R69. PV-R18 mencatat harga uji Rp50.000 per sesi setelah uji coba gratis. PV-R19 menetapkan isi paket bulanan dan sesi wawancara tambahan Rp65.000. PV-R20 menetapkan promo langganan pertama Rp75.000 dan harga normal Rp100.000 per bulan. PV-R21 menetapkan 1 Month Pass khusus wawancara sebagai opsi tambahan. PV-R22 menetapkan harga uji 1 Month Pass sebesar Rp249.000 sekali bayar untuk 30 hari. Masa aktif 1 Month Pass dimulai saat pembayaran berhasil dan berakhir tepat 30 hari (720 jam) setelah waktu pembayaran tersebut. Penjualan awal 1 Month Pass dibatasi maksimal 5 pembeli (PV-R24). PV-R25 mengatur sesi yang masih berlangsung saat pass kedaluwarsa. PV-R26 menetapkan aturan pembelian ulang pass. PV-R27 menetapkan evaluasi sebelum penjualan kepada pembeli keenam. PV-R28 menetapkan ambang biaya AI untuk penjualan lanjutan. PV-R29 menetapkan target gelombang kedua. PV-R30 menetapkan batas dana tambahan gelombang berbayar pertama. PV-R31 memungkinkan peninjauan ulang batas dana tersebut.

[Daftar Asumsi](docs/product/supporting/product-vision/Assumption-Register.md) memuat 16 hipotesis awal yang seluruhnya Belum Divalidasi. Penutupan task tidak mengklaim riset langsung sudah selesai. Arsitektur teknis dan stack implementasi ditetapkan pada tahap terkait.

PV-R33 menyetujui penutupan P01-04 dan memulai P01-05 dengan draf Daftar Risiko.

## Repository Git

Repository Git lokal menggunakan branch `main`. Sebelum menghubungkan atau mengunggah ke GitHub, tinjau isi dokumentasi dan tentukan akun, nama repository, serta visibilitasnya. Berkas lingkungan, kredensial lokal, kunci, dan log umum dikecualikan melalui [.gitignore](.gitignore); pengecualian ini tidak menggantikan pemeriksaan isi berkas sebelum dibagikan.
