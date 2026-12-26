# Kebijakan siklus hidup teknologi GoTalk

Berlaku sejak 24 Desember 2026 sesuai persetujuan NODE-D01–D10 dan FIX-D01–D18. Kebijakan ini melengkapi [ADR-001](../architecture/ADR-001-Technology-Stack.md) dan [ADR-008](../architecture/ADR-008-Cloud-and-API-Architecture.md).

## Pemilihan dan penguncian

**Latest Validated LTS** mengutamakan jalur LTS Node.js terbaru yang masih mendapat dukungan keamanan. Verifikasi jadwal, indeks rilis dan advisori resmi. Dahulukan patch keamanan. Current dan prarilis tidak layak sebagai standar produksi. Bandingkan baseline dengan kandidat unik pada kode dan lockfile identik. Jika kandidat terbaru gagal, pilih LTS tertinggi yang lulus seluruh pemeriksaan. Jika tidak ada, catat BLOCKED. Tanpa bukti resmi, beri tanda UNVERIFIED dan tunda adopsi.

Kunci patch persis di `.node-version` dan `engines.node`. Gunakan `packageManager` untuk versi pnpm dan simpan resolusi dependensi di pnpm-lock.yaml. Jalankan instalasi dengan `--frozen-lockfile`. Samakan versi pengembangan, CI dan produksi saat lingkungan tersedia. Verifikasi versi aktual pada setiap lingkungan, termasuk arsitektur CPU, paket native dan kemampuan penyedia menjalankan patch tersebut.

**Latest Validated Technology** mengutamakan rilis stabil terbaru yang didukung dan lolos validasi untuk pnpm, React, Vite, Fastify, TypeScript, Zod, Biome, Vitest, Playwright dan SDK AI. Periksa catatan rilis, kompatibilitas peer, persyaratan runtime dan jalur pemulihan. Pilih rilis basis data terbaru yang masih didukung dan uji migrasi serta pemulihan. Nilai model AI berdasarkan akurasi, latensi, biaya, keamanan dan kebutuhan produk. Nomor versi saja tidak menentukan pilihan.

## Peninjauan dan perubahan

Tim engineering meninjau setiap tiga bulan serta saat advisori keamanan relevan muncul. Tinjauan berikutnya 24 Maret 2027. Catat versi berjalan, status dukungan, tanggal akhir dukungan, dampak kerentanan, mitigasi, pemilik dan tenggat. Prioritaskan patch keamanan di luar siklus bila perlu. Setiap pengecualian mencantumkan alasan, risiko, batas waktu dan persetujuan Pemilik Produk.

1. Tetapkan alasan, ruang lingkup, bukti awal, dampak API, operasi dan rencana pemulihan. Minta persetujuan Pemilik Produk atas perubahan di luar mandat. Perubahan arsitektur mengikuti mekanisme ADR.
2. Uji satu perubahan utama dalam salinan terisolasi. Untuk kenaikan mayor, periksa panduan migrasi, API usang, tipe, paket native, TLS dan dukungan deployment. Batasi perubahan dependensi pada yang terbukti perlu. Tinjau diff manifest dan lockfile.
3. Bandingkan instalasi terkunci, resolusi workspace dan kontrak, lint, format, tipe, unit, integrasi, build, E2E, startup, health, respons simulasi, konsol dan penghentian. Ulangi pada checkout bersih serta terminal baru. Catat perintah, hasil dan peringatan. Satu pengukuran waktu tidak cukup untuk klaim performa.
4. Serahkan hasil dan risiko untuk persetujuan sebelum promosi. Bila ada regresi, hentikan promosi, pulihkan pin, manifest, lockfile dan artefak terakhir yang disetujui sebagai satu set. Aktifkan runtime lama yang masih didukung, instal ulang secara terkunci, jalankan kembali pemeriksaan dan catat hasil. Pastikan pemulihan data diuji sebelum migrasi yang sulit dibalik.

## Riwayat dan batasan

| Tanggal | Peristiwa | Bukti |
|---|---|---|
| 2026-12-24 | RS-D01–D65 menetapkan fondasi dengan baseline 24.24.0 | [P04-01](P04-01-Repository.md) |
| 2026-12-24 | NODE-D01–D10 dan revisi FIX-D01–D18 menetapkan pemilihan berbasis validasi | [P04-01A](P04-01A-Runtime-Compatibility.md) |

Validasi Windows lokal tidak mencakup produksi, CI, pengujian beban, integrasi berbayar atau penerimaan M0.
