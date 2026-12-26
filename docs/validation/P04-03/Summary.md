# P04-03 — AGENTS.md dan tata kelola engineering Codex

**Penerimaan teknis lokal PASS · 27 Desember 2026.** Pengujian menggunakan [baseline d988c86](https://github.com/Alfdhiw/GoTalk/commit/d988c863f1e5eb8249d6214643149cf3af50db67) dengan usulan perubahan lokal. Pemilik menyetujui tata kelola, perapian pelacakan laporan, koreksi aturan staging dan publikasi terkoordinasi. Penutupan milestone mengikuti pemeriksaan GitHub terpisah.

## Cakupan dan bukti

- **116 keputusan dan tindak lanjut.** Sebanyak 90 keputusan engineering, 12 aturan pelaporan, 12 keputusan pembersihan, FU-06 untuk perubahan versi teknologi dan FU-08 untuk pemisahan laporan lokal dari bukti publik.
- **30 dari 30 kriteria lulus.** [Matriks penerimaan](Acceptance-Matrix.md) mencatat hasil sebelum penambahan dua dokumen validasi P04-03 ini. Jumlah tautan, berkas snapshot dan dokumen pada matriks merujuk ke pengujian tersebut.
- **Instruksi Codex.** CLI menemukan instruksi utama dalam input model pada lingkungan terisolasi. Tinjauan aturan dan 15 simulasi keputusan lulus, termasuk batas otorisasi, penanganan kegagalan dan perlindungan data. Simulasi tidak menjamin perilaku model pada sesi mendatang.
- **Regresi Windows.** Node.js 26.15.1 dan pnpm 11.25.0 menjalankan instalasi terkunci, lint, format, pemeriksaan tipe dan build. Lima kasus otomatis unik lulus, terdiri atas dua unit, dua integrasi dan satu E2E. Simulasi HTTP menggunakan mock. Validasi ini tidak mencakup M0 atau layanan AI berbayar.

## Pelaporan dan privasi

Seluruh 203 berkas historis dicadangkan dan diverifikasi dengan SHA-256. Pelacakan 54 laporan dihentikan pada indeks tanpa menghapus salinan lokal. Sebanyak 149 berkas lainnya sudah diabaikan. Aturan ignore melindungi laporan baru dari staging biasa. **Cadangkan laporan pada clone lain sebelum menarik perubahan ini.**

Pemeriksaan lokal menemukan detail lingkungan yang memerlukan sanitasi. Pemindaian pola dan OCR terbatas tidak menemukan indikasi kredensial aktif, tetapi tidak menjamin semua data aman. Bukti mentah tetap lokal. Laporan yang pernah dipublikasikan masih dapat diakses melalui riwayat Git.

## Verifikasi publikasi

Temukan commit publikasi melalui [riwayat dokumen](https://github.com/Alfdhiw/GoTalk/commits/main/docs/validation/P04-03/Summary.md). Cocokkan parent dengan baseline, SHA remote dengan commit dan tree dengan snapshot yang diuji. Pastikan delapan dokumen validasi tersedia dan tree baru tidak memuat laporan mentah. Periksa tampilan tabel dan tautan di GitHub sebelum menutup milestone.

[Instruksi Codex](../../../AGENTS.md) · [Alur kerja](../../engineering/Codex-Workflow.md) · [Kebijakan pelaporan](../../engineering/Reporting-Policy.md) · [Kebijakan teknologi](../../engineering/Technology-Lifecycle-Policy.md)
