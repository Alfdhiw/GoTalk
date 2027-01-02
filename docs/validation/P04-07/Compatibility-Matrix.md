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

Linux dan Windows GitHub-hosted menunggu run. Angka laptop tidak menggantikan runner.

- FU-09 · @types/node 24.19.5 berbeda major dari Node 26.15.1. util.parseEnv dan sqlite.DatabaseSync tersedia sebagai fungsi dan memiliki deklarasi. Typecheck proyek lulus. Sampel ini tidak menjamin seluruh API setara. Pertahankan versi, evaluasi perubahan major pada eksperimen berizin bila ada kebutuhan baru.
- FU-10 · Bandingkan .node-version dan engines.node dengan process.versions.node, serta packageManager dengan pnpm --version pada setiap runner.
- FU-11 · Gunakan run Linux nyata, termasuk Chromium dan hasil gate untuk evaluasi. Simulasi lokal tidak cukup.
- FU-12 · Build lokal mengeluarkan dua peringatan anotasi Rollup pada Zod 4.6.7 di core/util.js dan core/regexes.js. Posisi komentar membuat anotasi optimasi dibuang. Build dan tes fungsional tetap berhasil. Dampak ukuran belum diukur. Pertahankan warning dan pantau upstream tanpa upgrade otomatis.
- FU-14 · Empat fixture lokal lulus pada panjang yang diuji. Bandingkan dengan Linux dan Windows hosted. Ini tidak menguji semua alias pendek atau batas sistem berkas. Jangan tutup tindak lanjut tanpa bukti yang memadai.

[Ringkasan validasi](Summary.md)
