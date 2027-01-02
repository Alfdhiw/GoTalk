# Diagnosis CI GoTalk

## Menentukan titik gagal

1. Cocokkan URL, event, PR, attempt dan head pada halaman run. Untuk PR, bandingkan SHA checkout hasil integrasi sementara dengan head yang diajukan. Push main harus menunjuk SHA hasil integrasi yang sah.
2. Jika run tidak muncul, periksa target, event, status Actions dan kebutuhan persetujuan. Jangan mengganti izin atau menjalankan kode PR dengan token tulis. Periksa ketersediaan label dan action resmi ketika setup gagal.
3. Cocokkan versi aktual dengan pin. Pada ERR_PNPM_OUTDATED_LOCKFILE bandingkan manifest dengan perubahan lockfile. Tahan integrasi sampai perubahan sah ditinjau. Jangan menghapus lockfile atau mematikan frozen install.
4. Reproduksi perintah pertama yang gagal dari [panduan CI](Continuous-Integration.md) pada checkout bersih. Bedakan kegagalan alat, fixture dan aplikasi. Tes EC-I01 memeriksa pengecualian bertingkat dan EC-I02 memisahkan sumber indeks dari berkas kerja. Jangan mencetak diff sensitif.
5. Untuk Vitest bandingkan kategori, panjang, separator, LF/CRLF dan cwd. Jangan mengubah registry Windows atau kembali diam-diam ke direktori awal. Jika pengukuran berhasil tetapi tes gagal, tahan rekomendasi merge.
6. Untuk Playwright periksa build, versi browser, proses yang menguasai port 3000 dan 5173, URL health serta lama startup. Batas awal 60 detik per layanan. Jangan menaikkan timeout tanpa diagnosis. Hentikan hanya proses milik tes. Simpan kegagalan pertama dan tandai kandidat flaky bila pengulangan berbeda.
7. Jika gate gagal atau run dibatalkan, periksa seluruh upstream. Satu hasil selain success memblokir integrasi. Catat warning apa adanya dan pisahkan dari kegagalan fungsional.

## Insiden, pengulangan dan pemulihan

Saat menemukan indikasi kebocoran, hentikan publikasi, laporkan privat tanpa nilai, dan ikuti [kebijakan kredensial](Credential-Management.md). Jangan mengunggah log mentah. Catat SHA dan kelompok gagal dalam laporan tersanitasi.

Simpan bukti sebelum mengulang. Untuk gangguan sementara yang terdiagnosis dan diizinkan, gunakan Re-run failed jobs di halaman run, lalu cek attempt dan seluruh hasil lagi. Pada PR P04-07, setiap rerun oleh Codex atau push lanjutan termasuk pembaruan bukti menghabiskan satu dari tiga siklus setelah run awal. Pertahankan hitungan lintas sesi dan hentikan setelah batas tercapai. Koreksi dalam PR yang sama. Jangan mengabaikan tes yang gagal.

Jika regresi sudah terintegrasi, identifikasi SHA, minta mandat revert melalui PR, periksa dampak pada check wajib dan ulangi suite. Jangan mematikan kontrol. Sesudah mandat integrasi terpisah, periksa event push pada SHA main, empat job dan gate, lalu ketersediaan serta hasil workflow_dispatch berizin. Catat URL, attempt, durasi dan keterbatasan sebelum menilai 70 kasus akhir.
