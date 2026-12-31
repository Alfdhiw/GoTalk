# P04-06 — Ringkasan validasi

**31 Desember 2026 · R3 High · Mode B**
Branch security/p04-06-environment-configuration dari 51422fcbe1f12352c2bfe5656a196c4a15587f7f. Tinjauan mencakup [konfigurasi aplikasi](../../engineering/Environment-Configuration.md), [pengelolaan kredensial](../../engineering/Credential-Management.md), perlindungan Git dan pengujian. Node.js 26.15.1 dan pnpm 11.25.0 tetap dipakai. Baseline Windows terisolasi lulus instalasi terkunci, validator ketat, 50 tes dokumentasi, pnpm check dan satu E2E.

## Hasil teknis awal sebelum koreksi PR #3

[Matriks](Acceptance-Matrix.md) memetakan 135 keputusan dan 50 kasus lingkungan. Hasil EC adalah 50 PASS, 0 FAIL, 0 BLOCKED dan 0 NOT TESTED. Pemeriksaan meliputi 13 tes lingkungan, 2 tes runtime, 51 tes dokumentasi, lint, format, typecheck, 2 unit, 2 integrasi, build dan 1 E2E dengan mock. Pengulangan pada salinan bersih tidak menambah jumlah kasus.

Port alternatif berfungsi melalui proxy loopback. Penanda sintetis tidak ditemukan pada keluaran yang diuji, termasuk artefak build dengan source map. Validator membedakan blob staging dari working tree. Dokumen Credential-Management.md memakai pengecualian jalur tunggal dengan tes regresi untuk berkas privat lain. Register mencakup 71 dokumen.

Pemeriksaan tracked pertama melaporkan dua contoh belum masuk indeks. Audit untracked dan staging selektif kedua contoh menyelesaikannya. Opsi pemisah NUL pada check-ignore awalnya gagal untuk argumen langsung. Probe tetap kini memakai pemisah baris, sedangkan inventaris path Git tetap memakai NUL. Hasil uji ulang lulus.

## Batas publikasi dan serah terima

Audit mencakup snapshot dan fixture, tanpa audit riwayat penuh. Pemindaian pola dapat keliru. Bukti mentah tetap lokal. Tidak ada API berbayar, deploy, perubahan Secrets, workflow atau proteksi. Pemulihan melalui konfigurasi awal atau revert berizin serta uji ulang sesuai panduan. Dugaan kebocoran memerlukan pencabutan berwenang sebelum pembersihan.

Mode B hanya untuk implementasi dan publikasi branch pada tugas ini. Pada serah terima awal CT-T13 P04-05 menunggu observasi pemilik pada formulir PR sebelum pengisian manual. EC-T13 menguji duplikasi contoh secara terpisah. Pemilik kemudian membuka PR #3. Tidak ada merge P04-06. Verifikasi SHA publikasi melalui serah terima. Penerimaan akhir menunggu pemilik.


## Verifikasi ulang PR #3 · 31 Desember 2026

Head yang ditinjau 0195e10dc718f32316aa698505655fbe760d42ba pada basis 51422fcbe1f12352c2bfe5656a196c4a15587f7f. **60/60 PASS** terdiri dari 50 kasus utama yang diuji ulang dan 10 skenario tambahan. Tidak ada FAIL, BLOCKED atau NOT TESTED untuk EC. P04-06 menunggu review pemilik.

- EC-I01. Probe lama melewatkan .env.local di kedua aplikasi. Git membuktikan negasi bertingkat membuka path tersebut tetapi kedua mode keluar 0. Sekarang keduanya keluar 1 untuk pelanggaran dan 0 untuk kontrol aman.
- EC-I02. Daftar literal staged melewatkan *.sqlite3. Untuk indeks lemah saja, hasil normal/staged berubah dari 0/0 ke 0/1. Untuk working tree lemah saja tetap 1/0. Jika keduanya lemah, hasil berubah dari 1/0 ke 1/1. Semua mode kini menguji aturan dari sumber masing-masing dengan Git terisolasi. Percobaan isolasi awal gagal dengan kode 2 pada Windows. Pengaturan HOME terpisah dan konfigurasi global /dev/null memulihkan operasi. Kode 2 tersebut tidak dihitung sebagai penolakan yang sah.
- EC-I03. Pada 31 Desember 2026 pemilik mengonfirmasi bahwa template terisi otomatis sebelum pengisian manual. Observasi pemilik dicatat dalam [PR #3](https://github.com/Alfdhiw/GoTalk/pull/3). CT-T13 PASS pascamerge membawa hasil P04-05 dari 39 PASS dan 1 BLOCKED menjadi 40/40 PASS. EC-T13 menguji duplikasi variabel secara terpisah.

Tes otomatis unik pada checkout bersih meliputi 20 lingkungan, 2 runtime dengan proxy dan pemeriksaan bundle, 51 dokumentasi, 2 unit, 2 integrasi serta 1 E2E mock. Instalasi terkunci, lint, format, typecheck dan build lulus. Build dari pnpm check mendahului tes runtime karena tes memerlukan server hasil kompilasi.

Probe terbatas pada sampel dan tidak menjamin seluruh variasi nama. Tidak ada audit riwayat penuh. Untuk regresi, ajukan revert berizin atas commit koreksi dan ulangi suite. Revert dapat mengembalikan celah pemeriksaan lama. Publikasi dan status PR diperiksa terpisah melalui serah terima.
