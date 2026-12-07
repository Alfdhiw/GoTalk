# GoTalk

GoTalk adalah Copilot Wawancara & Karier AI yang berada pada fase perencanaan produk.

- **Fase saat ini:** P01 — Perencanaan Produk
- **Task aktif:** [P01-06 — PRD Master GoTalk](docs/product/PRD-Master-GoTalk.md), Dalam Proses
- **Task terakhir selesai:** P01-05 — Daftar Risiko, Selesai pada 7 Desember 2026
- **Task berikutnya:** P01-07 — Product Roadmap, Direncanakan
- **Roadmap:** [Master Development Roadmap](https://app.notion.com/p/423fea28236f81a182e6e898b4c12d48)
- **Dokumentasi:** [Indeks Dokumentasi](docs/INDEX.md)
- **Status proyek:** Fase perencanaan berlanjut — P01-01, P01-02, dan P01-03 Selesai; P01-04 Selesai; P01-05 Selesai; P01-06 Dalam Proses

P01-01 telah ditutup atas instruksi Pemilik Produk melalui PV-R03 di [Log Peninjauan](docs/product/supporting/product-vision/Review-Log.md). [Visi Produk v1.3.3](docs/product/Product-Vision.md) tetap Disetujui; arah PV-D01–PV-D10 mengikuti persetujuan PV-R01 dan PV-R02, dengan penjabaran PV-D07 pada MVP-D02 melalui PV-R07. PV-D09 mengukur manfaat GoTalk setelah wawancara selesai, tanpa memasukkan hasil wawancara.

[P01-02 — Analisis Pasar & Pesaing](docs/product/Market-Competitor-Analysis.md) versi 1.1.6 tetap Disetujui dan task Selesai berdasarkan PV-R04 pada 3 Desember 2026, dengan hasil riset publik serta keterbatasan bukti yang diterima Pemilik Produk. Riset langsung dilakukan setelah aplikasi tersedia, pada lulusan baru perguruan tinggi di Indonesia yang belum pernah wawancara kerja. Fokus utama adalah masalah pengguna; pendalaman pembeda memprioritaskan konteks lulusan baru Indonesia dan keterbacaan Jawaban Hibrida.

Urutan validasi diselaraskan melalui PV-R05: **perencanaan P01 dan persetujuan finalnya → pengembangan aplikasi → riset langsung setelah aplikasi tersedia**. Bukti langsung pengguna bukan prasyarat penutupan fase P01, tetapi kelengkapan perencanaan dan persetujuan eksplisit tetap diperlukan. Acuan lengkap tersedia pada [Visi Produk bagian 13.1](docs/product/Product-Vision.md#131-urutan-perencanaan-pengembangan-dan-validasi). Fase P01 belum ditutup.

[P01-03 — Cakupan Produk MVP](docs/product/Product-Scope-MVP.md) v1.0.1 Disetujui dan task Selesai pada 4 Desember 2026 berdasarkan persetujuan eksplisit Pemilik Produk melalui PV-R10. Empat belas kemampuan, enam keputusan cakupan, dan sepuluh aturan analitik tetap berlaku. [P01-04](docs/product/AI-Cost-Business-Model.md) dimulai melalui PV-R11; PV-R15 memperbarui skala perencanaan. Penyelenggara GoTalk menanggung biaya uji coba terbatas dengan skala perencanaan 5 pengguna undangan per bulan. PV-R16 menetapkan batas pengeluaran tunai Rp500.000 per bulan. PV-R17 menetapkan kuota uji coba per mode melalui COST-D03. PV-R18 mencatat harga uji Rp50.000 per sesi setelah uji coba gratis. PV-R19 menetapkan isi paket bulanan dan sesi wawancara tambahan Rp65.000. PV-R20 menetapkan promo langganan pertama Rp75.000 dan harga normal Rp100.000 per bulan. PV-R21 menetapkan 1 Month Pass khusus wawancara sebagai opsi tambahan. PV-R22 menetapkan harga uji 1 Month Pass sebesar Rp249.000 sekali bayar untuk 30 hari. Masa aktif 1 Month Pass dimulai saat pembayaran berhasil dan berakhir tepat 30 hari (720 jam) setelah waktu pembayaran tersebut. Fase P01 belum ditutup. Penjualan awal 1 Month Pass dibatasi maksimal 5 pembeli (PV-R24). PV-R25 mengatur sesi yang masih berlangsung saat pass kedaluwarsa. PV-R26 menetapkan aturan pembelian ulang pass. PV-R27 menetapkan evaluasi sebelum penjualan kepada pembeli keenam. PV-R28 menetapkan ambang biaya AI untuk penjualan lanjutan. PV-R29 menetapkan target gelombang kedua. PV-R30 menetapkan batas dana tambahan gelombang berbayar pertama. PV-R31 memungkinkan peninjauan ulang batas dana tersebut.

[Daftar Asumsi](docs/product/supporting/product-vision/Assumption-Register.md) memuat 16 hipotesis awal yang seluruhnya Belum Divalidasi. Penutupan task tidak mengklaim riset langsung sudah selesai. Arsitektur teknis dan stack implementasi ditetapkan pada tahap terkait.

PV-R33 menyetujui penutupan P01-04 dan memulai P01-05 dengan draf Daftar Risiko.

## Repository Git

Repository Git lokal menggunakan branch `main`. Sebelum menghubungkan atau mengunggah ke GitHub, tinjau isi dokumentasi dan tentukan akun, nama repository, serta visibilitasnya. Berkas lingkungan, kredensial lokal, kunci, dan log umum dikecualikan melalui [.gitignore](.gitignore); pengecualian ini tidak menggantikan pemeriksaan isi berkas sebelum dibagikan.
