# P04-07 — Matriks kompatibilitas

## Kontrol lokal

Windows 10.0.26300, PowerShell dengan helper Node spawn tanpa shell untuk Vitest 4.1.12. Node 26.15.1 dan pnpm 11.25.0 sesuai pin. Panjang adalah jumlah karakter absolut direktori dan berkas tes. Pendek maksimal 100, panjang 170 untuk direktori. Fixture memuat salinan kontrak Health LF dan CRLF, memeriksa respons mock, menolak mode nyata serta memeriksa cwd, lokasi berkas dan separator. Cleanup berhasil.

| Lokasi | Direktori | Berkas | Tes lulus | Exit |
|---|---|---|---|---|
| Pendek tanpa spasi | 38 | 53 | 3 | 0 |
| Pendek dengan spasi | 38 | 53 | 3 | 0 |
| Panjang tanpa spasi | 170 | 185 | 3 | 0 |
| Panjang dengan spasi | 170 | 185 | 3 | 0 |

## Runner dan follow-up

[Run awal 53249480851](https://github.com/Alfdhiw/GoTalk/actions/runs/53249480851) · PR #4 · attempt 1. Panjang dalam karakter untuk direktori dan berkas, termasuk nama berkas tes. Vitest 4.1.12 diluncurkan langsung oleh Node tanpa shell. Setiap sel mencatat panjang direktori/berkas, jumlah tes lulus dan exit code.

| Runner dan shell langkah | Pendek | Pendek dengan spasi | Panjang | Panjang dengan spasi |
|---|---|---|---|---|
| ubuntu-24.04 · bash · kernel 7.0.0-1018-aws | 37/52 · 3 · 0 | 37/52 · 3 · 0 | 170/185 · 3 · 0 | 170/185 · 3 · 0 |
| windows-2025 · pwsh · 10.0.26100 | 24/39 · 3 · 0 | 24/39 · 3 · 0 | 170/185 · 3 · 0 | 170/185 · 3 · 0 |

FU-10 dan FU-11 memiliki bukti eksekusi nyata. Ketiga job aplikasi dan tata kelola mengonfirmasi Node 26.15.1 serta pnpm 11.25.0. Pada kedua OS, instalasi terkunci, pemeriksaan kualitas, dua tes runtime dan kedua diff lulus. Linux menjalankan Chromium dengan satu E2E lulus. Governance Linux lulus 20 tes environment, 51 dokumentasi dan 8 kebijakan. Windows lulus 20 dan 51 tes validator. Gate menerima tiga success.

Untuk FU-09 kedua runner mengonfirmasi dua API sampel. FU-12 dapat direproduksi pada kedua runner dan laptop dengan dua anotasi yang sama. FU-14 lulus pada delapan kombinasi hosted dengan cleanup terkonfirmasi. Cakupan temuan dan rekomendasi berikut tetap berlaku. Penutupan administratif menunggu review.

- FU-09 · @types/node 24.19.5 berbeda major dari Node 26.15.1. util.parseEnv dan sqlite.DatabaseSync tersedia sebagai fungsi dan memiliki deklarasi. Typecheck proyek lulus. Sampel ini tidak menjamin seluruh API setara. Pertahankan versi, evaluasi perubahan major pada eksperimen berizin bila ada kebutuhan baru.
- FU-10 · Bandingkan .node-version dan engines.node dengan process.versions.node, serta packageManager dengan pnpm --version pada setiap runner.
- FU-11 · Gunakan run Linux nyata, termasuk Chromium dan hasil gate untuk evaluasi. Simulasi lokal tidak cukup.
- FU-12 · Build lokal mengeluarkan dua peringatan anotasi Rollup pada Zod 4.6.7 di core/util.js dan core/regexes.js. Posisi komentar membuat anotasi optimasi dibuang. Build dan tes fungsional tetap berhasil. Dampak ukuran belum diukur. Pertahankan warning dan pantau upstream tanpa upgrade otomatis.
- FU-14 · Empat fixture lokal lulus pada panjang yang diuji. Bandingkan dengan Linux dan Windows hosted. Ini tidak menguji semua alias pendek atau batas sistem berkas. Jangan tutup tindak lanjut tanpa bukti yang memadai.

[Ringkasan validasi](Summary.md)
