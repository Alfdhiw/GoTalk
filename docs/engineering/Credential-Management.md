# Pengelolaan kredensial GoTalk

## Batas P04-06

Simulasi tidak memerlukan kredensial. Jangan membuat akun atau kunci untuk menjalankan tes. Gunakan fixture sintetis sementara di luar clone pengguna. Akses AI berbayar, deployment, rotasi, pengaturan repositori dan GitHub Secrets memerlukan mandat terpisah.

| Rencana mendatang | Batas sebelum aktivasi |
|---|---|
| Deepgram dan OpenAI | Backend saja setelah persetujuan, estimasi, batas biaya, timeout dan batas retry |
| Database | Identitas per lingkungan dan peran minimum, backup privat |
| Sesi | Kunci terpisah dengan prosedur invalidasi |
| Email | Akses kirim terbatas dan pemisahan sandbox |
| Pembayaran | Pisahkan sandbox, kredensial produksi dan verifikasi webhook |

Belum ada variabel aktif untuk layanan tersebut. Pilihan secret manager produksi menunggu keputusan infrastruktur.

## Siklus hidup berizin

1. Saat disetujui, tetapkan pemilik, tujuan, lingkungan, hak minimum dan kedaluwarsa terbatas bila tersedia. Buat melalui konsol resmi dan catat hanya ID referensi, masa berlaku dan penanggung jawab.
2. Simpan hanya pada lokasi privat yang disetujui. Untuk konfigurasi server lokal gunakan `apps/server/.env.local` dengan akses OS terbatas. Jangan taruh rahasia di root, web, kode, prompt, chat, riwayat perintah, tangkapan layar, laporan atau log. Gunakan editor aman. Pisahkan setiap lingkungan.
3. Evaluasi setiap 90 hari dan ketika terjadi insiden atau perubahan akses. Rotasi berizin dilakukan dengan penerbitan pengganti, pembaruan konsumen, verifikasi dan pencabutan lama. Konfirmasi bahwa akses lama ditolak. Cabut akses yang tidak diperlukan dan dokumentasikan waktu serta dampaknya.
4. Saat ada dugaan kebocoran, tahan publikasi dan laporkan privat tanpa nilai. Minta pemilik berwenang segera mencabut atau menonaktifkan kunci sebelum pembersihan repo. Jangan merotasi sendiri tanpa mandat. Selidiki pemakaian dan biaya, pulihkan akses minimum, uji ulang, catat penyebab dan pencegahan. Jangan menulis ulang riwayat tanpa keputusan terpisah.

Simpan CV, transkrip, audio dan data wawancara dalam direktori privat seperti `.private/`, bukan di direktori publik. Jangan mengandalkan ekstensi PDF, JSON, Markdown atau TXT untuk melindungi berkas. Periksa aturan dengan `git check-ignore --no-index -v -- .private/contoh.pdf` dan audit tracked secara terpisah. Ignore tidak melindungi berkas yang telanjur terlacak.

## Pemeriksaan lokal dan calon CI

| Perintah dari root | Sumber dan tujuan |
|---|---|
| `node scripts/validate-environment.mjs` | Path tracked dengan isi working tree |
| `node scripts/validate-environment.mjs --include-untracked` | Tambahkan berkas baru yang tidak diabaikan Git |
| `node scripts/validate-environment.mjs --staged` | Seluruh blob indeks termasuk .gitignore, tanpa membaca salinan kerja sebagai sumber audit |
| `node --test scripts/tests/validate-environment.test.mjs` | Fixture Git terisolasi dan pemeriksaan konfigurasi |
| `node scripts/validate-docs.mjs --strict` | Validator dokumentasi terpisah |

Exit 0 lulus, 1 pelanggaran, 2 kesalahan opsi atau eksekusi. Pemeriksaan read-only menilai nama privat, struktur contoh, aturan ignore dan pola berisiko. Symlink ditolak. Berkas privat ignored tidak dibuka. Verifikasi juga aturan Git efektif karena urutan, negasi dan aturan lokal dapat memengaruhi hasil. Jangan unggah bukti mentah. Gunakan [kebijakan pelaporan](Reporting-Policy.md).

Pola dapat menandai contoh sintetis atau melewatkan nilai terpotong, format baru dan konten terenkripsi. Periksa temuan secara privat sebelum keputusan. Pemeriksaan ini tidak mengaudit riwayat penuh, tidak menguji validitas kunci dan tidak memasang workflow CI. Lihat [konfigurasi lokal](Environment-Configuration.md).


## Pemeriksaan efektivitas ignore

Semua mode menggunakan probe privat dan publik yang sama. Validator membuat repositori sementara kosong dan hanya menyalin isi aturan .gitignore sesuai struktur relatif. Git menentukan efek urutan dan negasi melalui check-ignore --no-index --stdin -z. Aturan global dan info/exclude pengguna tidak ikut menentukan kelulusan. Direktori sementara dibersihkan setelah pemeriksaan.

Mode standar memeriksa isi kerja untuk path tracked. Gunakan --include-untracked untuk menyertakan aturan baru yang terlihat oleh Git. Mode --staged memakai mode dan ID blob dari satu inventaris indeks, termasuk aturan bertingkat. Konflik atau kegagalan Git menghentikan pemeriksaan. Jalur privat yang sudah terlacak ditolak sebelum pembacaan isi. Cakupan berupa sampel pada root, kedua aplikasi dan direktori pemilik aturan. Pengecualian untuk nama khusus di luar sampel tetap perlu review diff.
