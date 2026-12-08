---
document_id: GOTALK-P01-03
title: Cakupan Produk MVP — GoTalk
version: 1.1.0
status: Disetujui
task_status: Selesai
started_at: 2026-12-03
completed_at: 2026-12-04
phase: P01 — Perencanaan Produk
owner: Pemilik Produk
created_at: 2026-12-03
updated_at: 2026-12-08
language: id
approved_at: 2026-12-08
approved_by: Pemilik Produk
dependencies:
  - Product-Vision.md
  - Market-Competitor-Analysis.md
  - supporting/product-vision/Decision-Register.md
  - supporting/product-vision/Assumption-Register.md
---

# Cakupan Produk MVP — GoTalk

## 1. Tujuan dan status pekerjaan

P01-03 dimulai pada 3 Desember 2026 melalui PV-R06. Keputusan cakupan, konfirmasi penundaan, dan rincian analitik mengikuti PV-R07–PV-R09 pada [Log Peninjauan](supporting/product-vision/Review-Log.md). Pemilik Produk kemudian menyatakan: "untuk P01-03 sekarang saya setujui semua dan tutup" pada 4 Desember 2026, dicatat melalui PV-R10. Dokumen versi **1.0.1 Disetujui** dan task **Selesai** pada 2026-12-04. Versi 1.1.0 mencatat revisi platform dan sasaran wawancara langsung awal melalui PV-R71.

Tujuannya adalah mencatat batas produk minimum yang dipilih, penundaan yang disetujui, alasan prioritas, dan perilaku yang nantinya harus diperiksa. Dokumen ini bukan PRD final, desain UI, keputusan arsitektur, atau instruksi implementasi.

### 1.1 Ringkasan cakupan yang disetujui

- **Arah yang sudah disetujui** — Website GoTalk mencakup latihan wawancara dan asistensi langsung berizin di Google Meet. Persiapan dasar, Bahasa Indonesia dan Inggris, Jawaban Hibrida, serta penilaian manfaat mengikuti keputusan cakupan terkait.
- **Fokus yang dipilih:** persiapan dasar, asistensi wawancara berizin, Jawaban Hibrida, serta penilaian manfaat, dengan kontrol privasi dan penanganan kegagalan.
- **Dua tambahan dalam MVP:** unggah CV **PDF saja** sebagai pelengkap pengisian profil kandidat beserta deskripsinya; analisis otomatis kualitas jawaban setelah sesi selain penilaian manfaat GoTalk.
- **Konfirmasi PV-R08:** latihan wawancara AI lengkap dan analitik perkembangan juga masuk MVP; keduanya bukan fitur yang ditunda. Asistensi langsung tetap menjadi prioritas sesuai PV-D02, bukan beralih menjadi latihan terlebih dahulu.
- **Analitik melalui PV-R09:** latihan dan wawancara nyata tampil terpisah; relevansi, struktur, serta kejelasan dinilai dengan skor angka dan penjelasan per sesi. Tren memerlukan minimal tiga sesi sebanding pada gabungan kategori pertanyaan, posisi pekerjaan, dan bahasa. Data analitik disimpan sampai pengguna menghapusnya; analisis ulang bersyarat pada data jawaban yang masih tersedia secara sah.
- **Jawaban Hibrida:** jawaban ringkas menjadi tampilan utama; jawaban panjang hanya ketika pengguna membutuhkan. Identitas pengguna/sesi harus konsisten; kebutuhan akun/login dan riwayat persisten dirinci dalam PRD/ADR.
- **Yang ditunda:** dari tiga opsi latihan lengkap, analitik perkembangan, dan pembayaran, hanya pembayaran ditunda. Laporan evaluasi lengkap tetap menyusul sesuai MVP-D04; keputusan tersebut tidak dibatalkan oleh konfirmasi tiga opsi ini.
- **Status persetujuan:** seluruh dokumen disetujui dan P01-03 ditutup melalui PV-R10 pada 4 Desember 2026. MVP-D01–MVP-D06 serta MVP-AN01–MVP-AN10 tetap menjadi acuan cakupan; rincian yang dinyatakan belum ditentukan diteruskan ke PRD/ADR dan tidak diisi otomatis.

## 2. Acuan dan batas persetujuan

| Acuan | Hal yang dibawa ke P01-03 | Batasnya |
|---|---|---|
| [Visi Produk](Product-Vision.md) dan [Daftar Keputusan](supporting/product-vision/Decision-Register.md) | PV-D01–PV-D10 dan prinsip kebenaran, kendali, privasi, serta penggunaan berwenang | Arah produk tetap berlaku; rincian cakupan dicatat pada MVP-D01–MVP-D06 melalui PV-R07–PV-R09 |
| [Analisis Pasar & Pesaing](Market-Competitor-Analysis.md) | Konteks lulusan baru Indonesia dan keterbacaan Jawaban Hibrida sebagai prioritas pendalaman | Riset publik dan klaim pesaing bukan bukti kebutuhan atau keunggulan GoTalk |
| [Daftar Asumsi](supporting/product-vision/Assumption-Register.md) | PV-A01–PV-A16 untuk menelusuri alasan dan rencana evaluasi | Seluruh 16 hipotesis tetap Belum Divalidasi |
| PV-R04 dan PV-R05 pada [Log Peninjauan](supporting/product-vision/Review-Log.md) | Riset langsung setelah aplikasi tersedia; persetujuan P01 dapat mendahuluinya | Tidak menghapus pengujian teknis, keamanan, privasi, atau otorisasi |

PV-D01–PV-D10 tetap mengikuti Daftar Keputusan. MVP-D01–MVP-D06 pada bagian 9 menjadi sumber keputusan cakupan P01-03 dan MVP-AN01–MVP-AN10 merinci MVP-D06. Seluruh dokumen disetujui melalui PV-R10; persetujuan cakupan tidak memvalidasi kebutuhan pengguna, menjadikan kriteria sebagai hasil uji, atau menyetujui PRD, arsitektur, dan rilis secara otomatis.

## 3. Sasaran dan batas produk minimum

| Aspek | Batas yang menjadi acuan |
|---|---|
| Pengguna produk | Lulusan baru / pencari kerja awal karier di Indonesia sesuai PV-D03 dan PV-D04 |
| Responden riset setelah aplikasi tersedia | Lulusan baru perguruan tinggi di Indonesia yang belum pernah mengikuti wawancara kerja; bukan perubahan target produk secara keseluruhan |
| Platform dan bahasa | Web-first dengan Chrome di Windows sebagai target uji pertama. Latihan berjalan di GoTalk dan target wawancara langsung awal adalah Google Meet. Bahasa Indonesia dan Inggris mengikuti PV-D05. Cakupan kompatibilitas diperinci setelah pengujian. PV-D06 dan PV-R71. |
| Fokus penggunaan | Asistensi langsung berizin di Google Meet dengan persiapan dasar sesuai PV-D02, serta latihan mandiri di GoTalk sesuai PV-R08 dan PV-R71. |
| Hasil yang dituju | Bantuan komunikasi berbasis fakta kandidat, bukan jaminan lolos wawancara atau perekrutan |
| Batas rilis | Cakupan MVP fungsional disetujui untuk menjadi acuan perencanaan berikutnya; bukan otomatis produk siap komersial atau persetujuan rilis |

Alasan prioritas tetap hipotesis. Konteks proyek kuliah, kegiatan organisasi, atau magang bila ada perlu didukung tanpa mengharuskan pengguna mengarang pengalaman kerja. Contoh lokal tidak boleh disajikan sebagai pengalaman pribadi peserta jika belum dikonfirmasi.

## 4. Alur minimum dalam cakupan

1. **Siapkan dan konfirmasi konteks.** Pengguna mengisi profil kandidat beserta deskripsinya dan konteks pekerjaan. Unggah CV PDF tersedia sebagai pelengkap, bukan pengganti pengisian profil. Hasil ekstraksi PDF ditinjau dan dikonfirmasi pengguna; data gagal dibaca atau bertentangan tidak diam-diam mengganti fakta profil.
2. **Tinjau persiapan dasar atau pilih latihan AI.** Pengguna meninjau pengalaman yang relevan dan konteks pekerjaan. Latihan wawancara AI lengkap tersedia sebagai alur tersendiri sesuai MVP-F13; mengikuti latihan bukan syarat untuk menggunakan asistensi langsung yang berwenang.
3. **Mulai hanya sesi yang berwenang.** Pengguna memahami konteks izin dan pemrosesan data, lalu memulai pengambilan audio secara aktif. Jika izin tidak terpenuhi, alur asistensi langsung tidak dimulai; checkbox saja tidak cukup sebagai bukti otorisasi.
4. **Terima dan kendalikan bantuan.** Pertanyaan yang ditangkap ditampilkan bersama saran berbasis fakta. Pengguna membaca ringkasan, membuka rincian bila diperlukan, dan tetap menjawab dengan kata-katanya sendiri. Status aktif dan kontrol berhenti harus terlihat.
5. **Akhiri sesi, nilai manfaat, dan tinjau analisis jawaban.** Setelah wawancara berakhir, pengguna dapat memberi penilaian manfaat GoTalk dan memperoleh analisis otomatis kualitas jawaban berdasarkan jawaban kandidat yang tersedia secara sah. Keduanya terpisah; tidak mengisi penilaian dibedakan dari menyatakan tidak terbantu, dan analisis AI tidak menggantikan penilaian tersebut. Laporan evaluasi lengkap menyusul; kelulusan tidak diukur.
6. **Tinjau perkembangan per sesi.** Tampilan latihan dan wawancara nyata dipisahkan. Hasil menampilkan skor serta penjelasan untuk relevansi, struktur, dan kejelasan; tren baru tersedia setelah minimal tiga sesi sebanding pada kelompok kategori pertanyaan, posisi, dan bahasa yang sama. Pengguna dapat menghapus satu sesi atau seluruh riwayat analitik; data terhapus tidak digunakan lagi dalam tren. Aturan lengkap mengikuti bagian 9.1 dan tidak mengubah PV-D09.

Kegagalan koneksi, penolakan izin, atau konteks yang tidak cukup tidak boleh menyebabkan perekaman berlanjut secara tersembunyi, hilangnya kontrol berhenti, maupun jawaban yang mengarang fakta.

## 5. Kemampuan dalam cakupan MVP

Cakupan berikut menurunkan MVP-D01–MVP-D06 melalui PV-R07–PV-R09. Empat belas kemampuan dipertahankan; rincian MVP-F14 mengikuti sepuluh keputusan analitik pada bagian 9.1. Kriteria merupakan perilaku untuk diperjelas dalam PRD dan diuji kemudian; belum ada kemampuan yang diimplementasikan atau dinyatakan lulus.

| ID | Kemampuan | Batas minimum dan perilaku yang akan diperiksa | Ketertelusuran |
|---|---|---|---|
| MVP-F01 | Profil kandidat, deskripsi, dan konteks pekerjaan | Pengisian profil kandidat beserta deskripsinya tetap tersedia; proyek, organisasi, magang bila ada, keterampilan, dan deskripsi pekerjaan dapat ditinjau, diperbaiki, serta dikonfirmasi pengguna. PDF pada MVP-F11 adalah pelengkap; data yang tidak ada tidak diisi AI sebagai fakta | MVP-D03; PV-D01, PV-D03, PV-D04; PV-A06, PV-A07, PV-A10 |
| MVP-F02 | Persiapan dasar sebelum sesi | Pengguna meninjau ringkasan fakta yang relevan dengan pekerjaan dan melengkapi konteks yang kurang. Kemampuan ini terpisah dari latihan AI lengkap pada MVP-F13; tidak otomatis menjanjikan skor kesiapan yang belum ditetapkan | PV-D02; PV-A03, PV-A05, PV-A06 |
| MVP-F03 | Bahasa bantuan | Pengguna dapat menggunakan Bahasa Indonesia atau Inggris untuk pertanyaan dan bantuan. Percakapan campuran masuk skenario evaluasi kualitas; hasil yang meragukan ditandai, bukan diklaim selalu akurat | PV-D05; PV-A04, PV-A12 |
| MVP-F04 | Pengelolaan sesi dan otorisasi | Mulai sesi adalah tindakan aktif; status pengambilan audio terlihat, kontrol berhenti tetap dapat dijangkau, dan akhir sesi menghentikan pengambilan audio. Konteks yang melarang asistensi tidak dilayani. Rincian pembuktian izin perlu ditetapkan dalam PRD | PV-D02; PP-01, PP-05; PV-A14 |
| MVP-F05 | Pemahaman pertanyaan dan konteks jawaban sesi | Pertanyaan serta jawaban kandidat yang diperlukan untuk analisis berasal dari data sesi yang tersedia secara sah dan dapat ditinjau. Sumber serta cara memperolehnya ditentukan dalam PRD/ADR; tidak berarti menyimpan audio mentah secara bawaan. Ketidakpastian ditampilkan; saran AI bukan bukti jawaban yang benar-benar diucapkan | MVP-D04; PV-D02, PV-D05; PV-A01, PV-A04 |
| MVP-F06 | Saran yang didasarkan pada fakta | Saran memakai fakta kandidat yang telah dikonfirmasi dan konteks pekerjaan. Jika fakta tidak cukup atau relevansi meragukan, tampilkan keterbatasan, bukan pengalaman, angka pencapaian, atau kualifikasi rekaan | PV-D01, PV-D02; PP-02, PP-03, PP-09; PV-A06, PV-A07 |
| MVP-F07 | Jawaban Hibrida yang mudah dibaca | Jawaban ringkas menjadi tampilan utama; jawaban panjang tersedia hanya ketika pengguna membutuhkan. Rincian tidak menutupi kontrol sesi atau menjadi respons lisan otomatis. Panjang, jumlah poin, dan interaksi rinci ditetapkan dalam PRD | MVP-D02; PV-D07; PP-04; PV-A09, PV-A15 |
| MVP-F08 | Akhir sesi dan penilaian manfaat | Setelah wawancara berakhir, tawarkan penilaian manfaat satu kali per sesi. Kaitkan pengguna, sesi, dan penilaiannya secara konsisten agar pengguna unik mingguan tidak dihitung ganda. Belum menilai berbeda dari tidak terbantu; tidak ada penilaian awal bulan atau ukuran kelulusan. Mekanisme identitas dan periode respons dirinci dalam PRD | PV-D09; PV-A08, PV-A16 |
| MVP-F09 | Kendali dan minimisasi data | Jelaskan data yang diproses dan hindari penyimpanan audio mentah secara bawaan. Data analitik mengikuti empat kelompok data pada MVP-AN06, disimpan sampai pengguna menghapus, dengan penghapusan per sesi atau seluruh riwayat. Kebijakan profil, PDF, transkrip, data jawaban, dan penilaian manfaat tidak otomatis mengikuti retensi analitik; dirinci dalam PRD | MVP-D06, MVP-AN06–MVP-AN08; PP-01, PP-05, PP-06; PV-A13, PV-A14 |
| MVP-F10 | Kegagalan yang jelas dan batas penggunaan | Koneksi/layanan gagal atau batas penggunaan tercapai ditampilkan secara jelas; jangan menyajikan saran lama sebagai jawaban baru. Kontrol berhenti tetap berfungsi. Jenis batas dan angkanya menunggu P01-04; tidak ada janji penggunaan tanpa batas | PP-07, PP-08, PP-09; PV-D10; PV-A09 |
| MVP-F11 | Unggah CV PDF sebagai pelengkap | Hanya format PDF masuk cakupan unggah; hasil baca ditinjau sebelum menjadi fakta profil. Kegagalan, hasil kosong, atau konflik dengan profil tidak menyebabkan pengarang data atau penimpaan tanpa konfirmasi. Pengisian profil tetap dapat digunakan tanpa unggahan. Batas ukuran/halaman serta penanganan PDF hasil pindai atau terlindungi belum ditetapkan; DOCX tidak termasuk | MVP-D03; PP-02, PP-03, PP-06; PV-A06, PV-A07 |
| MVP-F12 | Analisis otomatis kualitas jawaban setelah sesi | Analisis memakai pertanyaan dan jawaban aktual yang tersedia secara sah, bukan saran AI yang diasumsikan diucapkan. Hasil untuk analitik menilai relevansi, struktur, dan kejelasan dengan skor angka disertai penjelasan; skala, bobot, serta rubrik rinci belum ditetapkan. Bukti kurang harus ditandai atau analisis ditahan. Analisis bukan fakta pasti, respons manfaat PV-D09, atau prediksi kelulusan; laporan lengkap ditunda | MVP-D04, MVP-D06; MVP-AN02, MVP-AN03; PV-D01, PV-D09; PP-02, PP-06, PP-09; PV-A07, PV-A08 |
| MVP-F13 | Latihan wawancara AI lengkap | Sediakan alur latihan dengan pewawancara AI, pertanyaan, jawaban pengguna, dan umpan balik yang terkait konteks kandidat/pekerjaan. Bentuk interaksi, pertanyaan lanjutan, rubrik, durasi, serta cakupan materi dirinci dalam PRD; bukan dianggap sudah diuji. Sesi wajib diberi label latihan dan tidak masuk hitungan wawancara nyata PV-D09 | MVP-D01; PV-R08; PV-D01, PV-D02, PV-D05; PV-A02–PV-A05, PV-A12 |
| MVP-F14 | Analitik perkembangan | Ikuti MVP-AN01–MVP-AN10 pada bagian 9.1: latihan/nyata terpisah, skor dan penjelasan per sesi untuk tiga aspek, kelompok pembanding kategori pertanyaan + posisi + bahasa, serta minimal tiga sesi sebanding untuk tren. Simpan hanya tanggal, jenis sesi, konteks pekerjaan, dan hasil analisis sampai pengguna menghapus; dukung hapus per sesi/seluruh riwayat. Analisis ulang hanya bila data jawaban masih tersedia secara sah, tanpa otomatis menyimpan jawaban | MVP-D01, MVP-D05, MVP-D06; PV-R08, PV-R09; PP-06, PP-09; PV-A08, PV-A16 |

Rilis web memerlukan pengujian kompatibilitas browser, perlindungan akses layanan dan data, serta pengujian teknis. Pemilihan bahasa pemrograman, framework, model AI, layanan transkripsi, sumber audio, penyimpanan, serta metode autentikasi tidak ditentukan di P01-03.

## 6. Batas di luar MVP dan penundaan yang disetujui

Konfirmasi PV-R08 menjawab tiga opsi yang ditanyakan: latihan wawancara AI lengkap dan analitik perkembangan masuk MVP; hanya pembayaran ditunda dari ketiganya. Laporan evaluasi lengkap tetap menyusul sesuai MVP-D04 pada PV-R07. Analitik perkembangan tidak otomatis mencakup laporan lengkap atau pustaka rekaman; batas berikut tidak membuka kembali pengecualian platform dan keselamatan yang sudah ada.

| Area | Status / batas | Alasan dan hubungan dengan arah produk |
|---|---|---|
| Pewawancara AI dan latihan lengkap | Masuk MVP-F13, bukan fitur yang ditunda | PV-R08 memasukkannya dalam cakupan; prioritas asistensi langsung PV-D02 tidak diubah dan rincian latihan menunggu PRD |
| Laporan evaluasi lengkap | Ditunda sesuai MVP-D04; bukan bagian MVP awal | Analisis otomatis kualitas jawaban tetap masuk MVP-F12; laporan evaluasi lengkap berbeda dari analisis tersebut |
| Analitik perkembangan | Masuk MVP-F14; mengikuti MVP-AN01–MVP-AN10 | Retensi analitik sampai pengguna menghapus dan dua cakupan penghapusan telah dipilih. Skala/rubrik, mekanisme akun, penyimpanan, serta pelaksanaan penghapusan tetap dirinci dalam PRD; pustaka rekaman tidak otomatis masuk |
| Pembayaran | Ditunda: checkout, pembayaran langganan, dan penagihan | Penundaan dikonfirmasi PV-R08, bukan keputusan bahwa GoTalk selamanya gratis, model B2C dibatalkan, atau akses layanan boleh tanpa perlindungan. Estimasi biaya dan model bisnis tetap dibahas pada P01-04 |
| Ekspansi platform dan bisnis | Cakupan awal memakai browser desktop dan Google Meet. Perluasan ke browser atau perangkat lain, Zoom, aplikasi native, admin perusahaan, dan integrasi ATS dibahas setelah evaluasi. | PV-D06 dan PV-R71 |
| Otomatisasi pencarian kerja | Tidak memasukkan lamaran otomatis, pencarian lowongan, atau penulisan CV lengkap | Menjaga cakupan Copilot Wawancara AI, bukan seluruh fungsi Copilot Karier |
| Pemrosesan AI offline penuh | Tidak memasukkan kemampuan offline penuh | Arah konseptual memprioritaskan cloud; ketahanan saat koneksi gagal tetap perlu ditangani |

Perekaman tersembunyi, penghindaran aturan asesmen, jawaban lisan otomatis atas nama kandidat, tindakan mengarang pengalaman, dan jaminan kelulusan **bukan fitur yang ditunda**: hal tersebut berada di luar batas produk yang diizinkan.

## 7. Rincian Jawaban Hibrida yang dipilih

Pemilik Produk menyetujui jawaban ringkas sebagai yang utama dan jawaban panjang hanya ketika pengguna membutuhkan melalui MVP-D02 pada PV-R07. Rincian ini memenuhi PV-D07; ukuran dan tata penyajian masih perlu ditetapkan dalam PRD:

- **Lapisan utama:** poin inti yang mudah dipindai dan merujuk fakta relevan kandidat. Tidak wajib menjadi paragraf siap dibacakan.
- **Lapisan tambahan:** penjelasan atau pengembangan jawaban yang dibuka pengguna bila perlu; dapat menunjukkan hubungan dengan proyek/kegiatan yang telah dikonfirmasi.
- **Konteks tidak cukup:** tampilkan keterangan konteks kurang atau arahan umum yang dilabeli sebagai arahan, bukan contoh pengalaman pribadi palsu.
- **Kendali tampilan:** rincian tidak mengambil alih percakapan atau menyembunyikan status dan kontrol berhenti. Ukuran huruf, jumlah poin, panjang jawaban, dan pola interaksi ditentukan dalam PRD/desain serta diuji kemudian.

Belum ada hasil yang membuktikan dua lapisan ini lebih mudah dibaca. Riset keterbacaan dilakukan setelah aplikasi tersedia, dengan membedakan pendapat pengguna, perilaku yang diamati pada simulasi, dan pengalaman wawancara nyata.

## 8. Kriteria evaluasi produk dan rencana validasi

Kriteria berikut adalah rencana pemeriksaan sebelum penggunaan/rilis terkait, **bukan hasil yang sudah lulus**:

| Area | Skenario yang perlu diperiksa | Batas penafsiran |
|---|---|---|
| Alur inti | Konteks dikonfirmasi, sesi berwenang dimulai, pertanyaan dipahami, saran dibaca, sesi dihentikan, dan penilaian ditawarkan | Pengujian alur fungsional tidak memvalidasi kebutuhan pasar |
| Fakta dan konteks Indonesia | Proyek kuliah/organisasi relevan, magang tidak ada, konteks kurang, dan pertanyaan di luar pengalaman kandidat | Saran harus menyatakan keterbatasan, bukan mengarang cerita; belum ada benchmark hasil |
| Profil dan CV PDF | Profil diisi tanpa PDF, PDF dapat dibaca, hasil ekstraksi salah/kosong, data bertentangan, serta berkas bukan PDF | Hasil ekstraksi tidak otomatis menjadi fakta atau menimpa profil; batas berkas dan dukungan PDF hasil pindai belum diputuskan |
| Bahasa dan keterbacaan | Pertanyaan Indonesia, Inggris, campuran; poin utama dibandingkan dengan rincian tambahan | Ambang kualitas, keterbacaan, dan latensi belum ditetapkan sebagai target mengikat |
| Otorisasi dan privasi | Izin tidak terpenuhi, pengguna menghentikan sesi, layanan gagal, data dihapus, serta data sesi tidak sengaja tercatat | Syarat keselamatan Visi Produk tetap berlaku; rincian dan kasus uji perlu ditetapkan dalam PRD |
| Pengukuran manfaat | Penilaian diisi, dilewati, dikirim ulang, atau terlambat; satu pengguna mengikuti beberapa sesi | Pengguna unik mingguan dihitung tanpa duplikasi; kebijakan periode respons dan identitas belum diputuskan |
| Analisis otomatis kualitas jawaban | Jawaban tersedia, tidak tersedia/terpotong, atau berbeda dari saran AI; skor dan penjelasan untuk relevansi, struktur, serta kejelasan | Skala/bobot dan kualitas belum ditetapkan atau diuji; hasil AI tidak menggantikan respons manfaat pengguna atau menjadi ukuran kelulusan |
| Latihan wawancara AI lengkap | Alur pertanyaan, jawaban, dan umpan balik; konteks kandidat kurang; pengguna menghentikan latihan; bahasa yang didukung | Label latihan harus jelas dan tidak menghasilkan hitungan wawancara nyata pada PV-D09; mutu serta cakupan latihan belum diuji |
| Analitik perkembangan | Tampilan latihan/nyata terpisah; satu, dua, dan tiga sesi pada kelompok yang sama; kategori/posisi/bahasa berbeda; metode penilaian tidak sebanding | Hasil per sesi tetap tersedia bila valid, tetapi tren memerlukan minimal tiga sesi sebanding dan tidak mencampur jenis sesi. Ambang tiga adalah aturan tampilan, bukan bukti validitas penilaian |
| Retensi dan penghapusan analitik | Data disimpan sampai pengguna menghapus; hapus satu sesi, seluruh riwayat, serta penghapusan yang menurunkan kelompok dari tiga menjadi dua sesi | Data terhapus tidak dipakai lagi untuk hasil/tren atau analisis ulang; tampilan dihitung ulang dan kembali ke status data belum cukup bila syarat tren tidak terpenuhi. Pelaksanaan penghapusan pada penyimpanan/cadangan dirinci dalam PRD/ADR |
| Analisis ulang | Metode AI berubah dengan data jawaban/konteks pertanyaan yang cukup, data tidak tersedia, atau data telah dihapus | Analisis ulang hanya pada data yang tersedia secara sah dan diizinkan; tanpa data atau konteks yang cukup, tampilkan keterbatasan dan jangan mengarang jawaban. Hasil lama/baru perlu identitas metode agar tidak dibandingkan seolah memakai rubrik yang sama |
| Kegagalan dan biaya | Koneksi putus, hasil AI terlambat/tidak tersedia, serta batas penggunaan tercapai | Jangan menjanjikan latensi, biaya, atau kuota yang belum diuji dan disetujui |

Pengujian internal terkontrol boleh memakai pertanyaan serta audio uji yang sah; pengujian tersebut dibedakan dari fitur latihan AI pada MVP-F13 dan bukan pelaksanaan riset pengguna yang diklaim selesai. Implementasi dan pengujian belum dimulai dalam task dokumentasi ini.

Mengikuti PV-R04 dan PV-R05, riset langsung menunggu aplikasi tersedia. Responden awal tetap lulusan baru tanpa pengalaman wawancara. Tugas simulasi dan fitur latihan AI dapat menguji pemahaman, keterbacaan, serta kualitas analisis atas jawaban uji, tetapi **tidak dihitung sebagai wawancara nyata dalam PV-D09**. PV-A08 serta cakupan respons nyata PV-A16 memerlukan tindak lanjut setelah wawancara yang relevan. Persetujuan cakupan melalui PV-R07/PV-R08 tidak mengubah status hipotesis menjadi tervalidasi.

## 9. Keputusan cakupan dan hasil peninjauan

Register berikut menjadi satu sumber keputusan cakupan P01-03. Lima jawaban awal mengikuti PV-R07; MVP-D01 diperjelas melalui PV-R08. Sepuluh jawaban analitik pada PV-R09 membentuk MVP-D06 dan MVP-AN01–MVP-AN10. MVP-D02–MVP-D05 tetap mengikuti PV-R07. Kolom usulan awal dipertahankan sebagai riwayat, bukan sebagai cakupan aktif yang bertentangan dengan keputusan final.

| ID | Usulan awal — riwayat | Alasan / konsekuensi keputusan | Status | Keputusan final yang berlaku | Tanggal / pemberi persetujuan |
|---|---|---|---|---|---|
| MVP-D01 | Gunakan sepuluh kemampuan MVP-F01–MVP-F10 sebagai batas MVP fungsional; tunda latihan lengkap, analitik mendalam, dan pembayaran | PV-R08 memasukkan latihan lengkap dan analitik perkembangan; dari tiga opsi yang dikonfirmasi hanya pembayaran ditunda. Tambahan PDF dan analisis mengikuti MVP-D03/MVP-D04; prioritas asistensi langsung PV-D02 tetap berlaku | Disetujui | MVP mencakup persiapan dasar, asistensi wawancara berizin, Jawaban Hibrida, penilaian manfaat, kontrol privasi, penanganan kegagalan, latihan wawancara AI lengkap, dan analitik perkembangan. Pembayaran ditunda; laporan evaluasi lengkap tetap menyusul sesuai MVP-D04 | 2026-12-04 / Pemilik Produk; PV-R07 dan PV-R08 |
| MVP-D02 | Gunakan poin inti sebagai lapisan utama Jawaban Hibrida dan rincian opsional sebagai lapisan kedua | Mengutamakan keterbacaan; panjang dan tata penyajian dirinci dalam PRD, manfaatnya belum divalidasi | Disetujui | Jawaban ringkas menjadi yang utama; jawaban panjang hanya ketika pengguna membutuhkan | 2026-12-04 / Pemilik Produk; PV-R07 |
| MVP-D03 | Wajibkan input teks dan konfirmasi konteks terlebih dahulu; impor berkas CV menjadi perluasan jika disetujui | Profil dan deskripsi tetap diisi; unggahan hanya pelengkap. Hasil PDF perlu ditinjau dan dikonfirmasi; dukungan DOCX tidak masuk keputusan | Disetujui | Pengisian profil kandidat beserta deskripsinya tetap tersedia, ditambah unggah CV menggunakan PDF saja sebagai fitur pelengkap dalam MVP | 2026-12-04 / Pemilik Produk; PV-R07 |
| MVP-D04 | Batasi fungsi setelah sesi pada penilaian manfaat minimal; tunda analisis kualitas jawaban otomatis lengkap | Memerlukan jawaban kandidat yang tersedia secara sah; analisis AI dipisahkan dari penilaian manfaat PV-D09. Rubrik dan bentuk analisis perlu dirinci | Disetujui | Setelah sesi tersedia penilaian manfaat GoTalk dan analisis otomatis kualitas jawaban; laporan evaluasi lengkap menyusul | 2026-12-04 / Pemilik Produk; PV-R07 |
| MVP-D05 | Wajibkan identitas pengguna/sesi yang konsisten untuk pengukuran dan kontrol data, tetapi tetapkan kebutuhan akun serta riwayat persisten dalam PRD/ADR | Menghindari penghitungan ganda; retensi minimal untuk metrik harus konsisten dengan penghapusan dan privasi. Persetujuan ini tidak menetapkan login wajib atau riwayat permanen | Disetujui | Identitas pengguna/sesi yang konsisten diwajibkan; rincian kebutuhan akun/login dan riwayat persisten ditetapkan dalam PRD/ADR | 2026-12-04 / Pemilik Produk; PV-R07 |
| MVP-D06 | Perinci data, penilaian, perbandingan, retensi, penghapusan, dan analisis ulang untuk analitik perkembangan | Memisahkan latihan/nyata serta penilaian kualitas dari PV-D09; analisis ulang memerlukan jawaban yang tersedia secara sah, tanpa menambahkan penyimpanannya otomatis. Skala/bobot dan pelaksanaan teknis belum ditentukan | Disetujui | Terapkan MVP-AN01–MVP-AN10 pada bagian 9.1 sesuai sepuluh jawaban Pemilik Produk | 2026-12-04 / Pemilik Produk; PV-R09 |

Sumber keputusan adalah lima jawaban awal pada PV-R07, konfirmasi cakupan pada PV-R08, serta sepuluh jawaban analitik pada PV-R09. Peninjauan berikutnya dapat dilakukan melalui chat dengan menyebut ID keputusan. Perubahan yang bertentangan dengan PV-D01–PV-D10 tetap memerlukan revisi keputusan produk tersendiri.

Konfirmasi penundaan dan rincian analitik mengikuti PV-R08/PV-R09. Pemilik Produk menyetujui seluruh dokumen dan mengotorisasi penutupan P01-03 melalui PV-R10 pada 4 Desember 2026. Rincian teknis PDF, latihan AI, skala/bobot skor, rubrik, akun/login, penyimpanan, dan pelaksanaan penghapusan yang belum ditetapkan diteruskan ke PRD/ADR, bukan dianggap sudah diputuskan oleh persetujuan ini. Arah retensi analitik tetap mengikuti MVP-AN07; tidak ada perluasan penyimpanan jawaban otomatis.

### 9.1 Rincian analitik perkembangan yang disetujui

Sepuluh keputusan berikut berasal dari jawaban bernomor Pemilik Produk pada **2026-12-04** melalui **PV-R09**, dengan pemberi persetujuan **Pemilik Produk**. Aturan ini merinci MVP-D06 dan MVP-F14 tanpa mengubah PV-D09. Persetujuan seluruh dokumen dan penutupan task kemudian dicatat melalui **PV-R10**.

| ID | Aspek | Keputusan yang berlaku | Status |
|---|---|---|---|
| MVP-AN01 | Sumber dan tampilan | Latihan dan wawancara nyata masuk analitik dengan tampilan yang dipisahkan; keduanya tidak digabung sebagai satu jenis sesi | Disetujui |
| MVP-AN02 | Aspek penilaian | Relevansi terhadap pertanyaan, struktur jawaban, dan kejelasan penjelasan. Indikator lain tidak otomatis ditambahkan | Disetujui |
| MVP-AN03 | Bentuk hasil | Skor angka disertai penjelasan; skala angka, bobot antaraspek, agregasi, dan rubrik rinci belum dipilih | Disetujui |
| MVP-AN04 | Kelompok pembanding | Gabungan jenis/kategori pertanyaan, posisi pekerjaan, dan bahasa yang sama, dengan latihan/nyata tetap dipisahkan sesuai MVP-AN01 | Disetujui |
| MVP-AN05 | Rentang tampilan | Per sesi; ringkasan mingguan, bulanan, atau rentang bebas tidak otomatis menjadi cakupan tambahan | Disetujui |
| MVP-AN06 | Data analitik yang disimpan | Cukup tanggal, jenis sesi, konteks pekerjaan, dan hasil analisis. Ini bukan persetujuan menyimpan teks pertanyaan, jawaban lengkap, atau audio mentah sebagai riwayat analitik | Disetujui |
| MVP-AN07 | Masa simpan | Sampai pengguna menghapusnya; tidak menetapkan kedaluwarsa berdasarkan umur data analitik. Kebijakan ini khusus data analitik pada MVP-AN06, bukan otomatis semua jenis data produk | Disetujui |
| MVP-AN08 | Cakupan penghapusan | Tersedia penghapusan per sesi dan seluruh riwayat analitik sekaligus; data terhapus tidak ditampilkan kembali atau dipakai lagi untuk tren/analisis ulang | Disetujui |
| MVP-AN09 | Minimum untuk tren | Minimal tiga sesi sebanding. Bila belum terpenuhi, tampilkan data belum cukup untuk tren; hasil individual per sesi tetap dapat ditampilkan bila tersedia dan valid | Disetujui |
| MVP-AN10 | Perubahan metode penilaian | Dianalisis ulang apabila data jawaban masih tersedia secara sah dan konteks yang diperlukan untuk penilaian memadai. Bila tidak tersedia, tidak cukup, atau telah dihapus, analisis ulang tidak dilakukan dan keterbatasannya ditampilkan; jawaban tidak direkonstruksi dari skor atau saran AI | Disetujui |

#### Batas data, keterbandingan, dan analisis ulang

- **Metadata minimum, bukan transkrip tambahan.** Identitas pengguna/sesi tetap mengikuti MVP-D05. Posisi berada dalam konteks pekerjaan; kategori pertanyaan, bahasa, dan penanda metode/rubrik diperlukan sebagai metadata hasil analisis agar MVP-AN04 dan MVP-AN10 dapat diterapkan. Ini tidak menambah penyimpanan teks jawaban/pertanyaan atau rekaman. Bentuk field teknis serta lokasi penyimpanan ditetapkan dalam PRD/ADR, bukan skema database pada task ini.
- **Tiga sesi pada kelompok yang sebanding.** Minimum dihitung terpisah untuk latihan/nyata dan gabungan kategori pertanyaan, posisi, serta bahasa. Hasil dengan metode/rubrik yang tidak sebanding tidak dicampur tanpa analisis ulang yang sah atau penandaan keterbatasan. Tiga sesi adalah aturan tampilan yang dipilih, bukan jaminan validitas statistik, akurasi AI, atau bukti perkembangan yang telah terukur.
- **Per sesi tidak berarti semua sesi adalah satu tren.** Satu atau dua hasil individual boleh ditampilkan bila valid, tetapi kesimpulan tren menunggu batas minimum. Tampilan utamanya tetap per sesi; tidak menambahkan ringkasan mingguan/bulanan atau mengubah penghitungan mingguan PV-D09.
- **Retensi terbatas pada data yang disepakati.** Simpan empat kelompok data MVP-AN06 sampai pengguna menghapusnya; jangan menerapkan keputusan ini otomatis pada profil, PDF, audio, transkrip, atau jawaban. Penghapusan per sesi menghapus data analitik sesi itu dari riwayat serta perhitungan yang bergantung padanya; penghapusan seluruh riwayat tidak otomatis menghapus profil kandidat atau akun.
- **Penghapusan memperbarui tampilan dan pekerjaan turunan.** Hasil/tren perlu dihitung ulang dari data yang masih tersedia; bila tersisa kurang dari tiga sesi sebanding, tampilkan data belum cukup untuk tren. Analisis ulang tidak boleh menggunakan atau memunculkan kembali data yang sudah dihapus. Rincian penanganan antrean, salinan hasil, cache, serta cadangan dan waktu pemenuhan penghapusan ditetapkan dalam PRD/ADR; belum diklaim selesai.
- **Analisis ulang bersyarat, bukan izin menyimpan jawaban.** Pilihan MVP-AN06 tidak menyimpan jawaban lengkap sebagai riwayat analitik. Karena itu, MVP-AN10 hanya dapat dijalankan jika jawaban masih tersedia dari sumber lain yang sah, diizinkan, belum dihapus, dan dilengkapi konteks pertanyaan yang cukup untuk aspek penilaian terkait; tidak ada sumber atau retensi jawaban baru yang disetujui otomatis. Bila tidak tersedia atau tidak cukup, tampilkan alasan analisis ulang tidak dapat dilakukan dan tandai hasil lama dengan metode penilaiannya. Jangan menganggap hasil lama/baru langsung sebanding.
- **Rincian yang belum ditentukan.** Skala skor, bobot, rubrik tiap aspek, agregasi hasil, penanganan kategori/bahasa campuran, mekanisme identitas/akun, serta pelaksanaan dan pemicu analisis ulang masih perlu ditetapkan dalam PRD/ADR. Tidak ada angka skor, ambang kelulusan, atau biaya yang dikarang dari jawaban ini.

## 10. Dependensi dan dampak terhadap tahap berikutnya

- **P01-04 — Biaya AI & Model Bisnis:** hitung asistensi, PDF, analisis, latihan AI, penyimpanan analitik sampai pengguna menghapus, serta analisis ulang yang bersyarat pada ketersediaan jawaban. Retensi tidak berbatas umur dapat menambah kebutuhan penyimpanan; frekuensi, kuota, dan biaya belum ditetapkan. Pembayaran tetap ditunda, bukan alasan mengabaikan biaya.
- **P01-05 — Daftar Risiko:** telusuri kualitas skor/penjelasan, keterbandingan tiga sesi, data yang tidak tersedia untuk analisis ulang, pertumbuhan data sampai dihapus, pemulihan data terhapus, privasi, serta perubahan metode AI. Persetujuan aturan tampilan bukan bukti kualitas analisis atau pasar.
- **P01-06 — PRD Induk GoTalk:** turunkan MVP-AN01–MVP-AN10 menjadi alur dan kasus uji; rinci skala/bobot/rubrik, metadata pembanding, label metode, minimum tiga sesi, penghapusan dan pembaruan tren, serta pemicu analisis ulang hanya saat jawaban tersedia secara sah. Jangan menambah penyimpanan jawaban tanpa keputusan terpisah atau mengubah PV-D09.
- **P01-07 — Roadmap Produk:** masukkan latihan AI lengkap dan analitik perkembangan ke cakupan MVP, dengan prioritas asistensi langsung tetap mengikuti PV-D02; bedakan dari pembayaran dan laporan evaluasi lengkap yang menyusul. Urutan pembangunan perlu ditetapkan tanpa mengubah roadmap Notion otomatis atau menjadikan validasi pengguna prasyarat penutupan P01.
- **P01-08 — Persetujuan Perencanaan Produk:** meninjau kelengkapan perencanaan dan asumsi yang masih terbuka; persetujuan fase tidak terjadi otomatis karena P01-03 dimulai.
- **Tahap teknis terkait:** kelayakan sumber audio, keamanan akses, transkripsi, model AI, distribusi web, penyimpanan, dan kontrol biaya masih perlu diputuskan serta diuji; belum ada mandat stack implementasi dari dokumen ini.

Pada penutupan P01-03, dokumen P01-04–P01-08, PRD, ADR, dan kode aplikasi belum dibuat. P01-04 kemudian dimulai melalui PV-R11; status terkini terdapat pada [indeks](../INDEX.md).

## 11. Kriteria penerimaan task P01-03

- [x] P01-03 dimulai dengan metadata Draf / Dalam Proses dan dependency yang tersedia.
- [x] Acuan, keputusan cakupan, dan penundaan yang disetujui dibedakan.
- [x] Alur inti, empat belas kemampuan, batas penundaan, serta keterkaitan keputusan/asumsi didokumentasikan.
- [x] Jawaban Hibrida mengikuti MVP-D02: ringkas utama dan panjang saat dibutuhkan, tanpa mengklaim validasi.
- [x] Rencana evaluasi fungsional dibedakan dari riset pengguna setelah aplikasi tersedia.
- [x] Dampak PDF, analisis jawaban, latihan AI, serta aturan data/retensi/analisis ulang analitik terhadap biaya, risiko, PRD, dan roadmap dicatat.
- [x] Lima jawaban Pemilik Produk dicatat pada MVP-D01–MVP-D05 melalui PV-R07 beserta tanggal dan pemberi persetujuan.
- [x] Narasi dan daftar kemampuan disinkronkan dengan keputusan peninjauan yang benar-benar diberikan.
- [x] Pemilik Produk mengonfirmasi melalui PV-R08: latihan lengkap dan analitik perkembangan masuk MVP; dari tiga opsi yang ditanyakan hanya pembayaran ditunda.
- [x] Sepuluh jawaban analitik dicatat pada MVP-D06 dan MVP-AN01–MVP-AN10 melalui PV-R09, tanpa mengubah status hipotesis atau menutup task.
- [x] Pemilik Produk menyetujui seluruh dokumen dan mengotorisasi penutupan P01-03 pada 2026-12-04 melalui PV-R10.

Seluruh kriteria penerimaan dokumentasi P01-03 terpenuhi melalui PV-R10; task Selesai pada 4 Desember 2026. Penutupan ini bukan hasil implementasi, pengujian aplikasi, validasi pengguna, persetujuan PRD/arsitektur, atau penutupan seluruh fase P01. Empat belas kemampuan, enam keputusan cakupan, dan sepuluh aturan analitik tidak diubah. [P01-04 — Biaya AI & Model Bisnis](AI-Cost-Business-Model.md) kemudian dimulai sebagai Draf / Dalam Proses melalui PV-R11.

## 12. Referensi dan riwayat perubahan

Acuan lokal: [Visi Produk](Product-Vision.md), [Analisis Pasar & Pesaing](Market-Competitor-Analysis.md), [Daftar Keputusan](supporting/product-vision/Decision-Register.md), [Daftar Asumsi](supporting/product-vision/Assumption-Register.md), dan [Log Peninjauan](supporting/product-vision/Review-Log.md). Tidak ada klaim riset publik baru atau harga penyedia baru yang ditambahkan dalam P01-03 ini.

| Versi | Tanggal | Perubahan | Status |
|---|---|---|---|
| 0.1.0 | 2026-12-03 | Memulai P01-03 melalui PV-R06; mengusulkan alur, sepuluh kemampuan minimum, batas penundaan, rincian Jawaban Hibrida, lima keputusan terbuka, serta rencana evaluasi dan dampak tahap berikutnya | Draf |
| 0.2.0 | 2026-12-04 | Mencatat lima keputusan melalui PV-R07: fokus MVP, ringkas utama/panjang saat dibutuhkan, profil dengan pelengkap PDF saja, penilaian manfaat dan analisis otomatis kualitas jawaban, serta identitas konsisten. Menambah MVP-F11/MVP-F12; laporan lengkap ditunda, penundaan lain belum dikonfirmasi. Dokumen tetap Draf dan task Dalam Proses | Draf |
| 0.3.0 | 2026-12-04 | Menegaskan MVP-D01 melalui PV-R08: latihan wawancara AI lengkap dan analitik perkembangan masuk sebagai MVP-F13/MVP-F14; dari tiga opsi konfirmasi hanya pembayaran ditunda. Laporan lengkap tetap menyusul sesuai MVP-D04; task masih Dalam Proses | Draf |
| 0.4.0 | 2026-12-04 | Mencatat sepuluh keputusan analitik melalui PV-R09 sebagai MVP-D06/MVP-AN01–MVP-AN10: pemisahan mode, tiga aspek, skor dan penjelasan per sesi, kelompok pembanding, data minimum, simpan sampai dihapus, dua cakupan penghapusan, minimum tiga sesi, serta analisis ulang bersyarat. Skala/bobot belum dipilih; task tetap Dalam Proses | Draf |
| 1.0.0 | 2026-12-04 | Pemilik Produk menyetujui seluruh dokumen dan menutup P01-03 melalui PV-R10. Status menjadi Disetujui / Selesai dengan tanggal dan pemberi persetujuan; isi kemampuan, keputusan, aturan analitik, serta rincian PRD yang masih terbuka tidak diubah atau dianggap tervalidasi | Disetujui |
| 1.0.1 | 2026-12-04 | Menyinkronkan dimulainya P01-04 melalui PV-R11; cakupan dan persetujuan P01-03 tidak berubah | Disetujui |
| 1.1.0 | 2026-12-08 | Selaraskan platform web serta cakupan latihan dan Google Meet melalui PV-R71. | Disetujui |
