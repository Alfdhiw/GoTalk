---
document_id: GOTALK-P01-06
title: PRD Master GoTalk
version: 1.2.0
status: Disetujui
task_status: Selesai
approved_at: 2026-12-09
completed_at: 2026-12-07
started_at: 2026-12-07
owner: Pemilik Produk
---

# PRD Master GoTalk

GoTalk adalah aplikasi web untuk persiapan, latihan, dan asistensi wawancara kerja dengan AI ketika diizinkan. Google Meet adalah target wawancara langsung awal. Chrome di Windows menjadi target uji pertama sesuai PV-R71. Target riset langsung awal adalah lulusan baru perguruan tinggi di Indonesia yang belum pernah mengikuti wawancara kerja. Peserta mengelola fakta profil dan menjalankan sesi. Pemilik Produk mengoordinasikan pilot, biaya, dan tindak lanjut risiko. Sejak tahap awal, setiap peserta wajib memiliki akun GoTalk sendiri dan dapat mendaftar melalui jalur umum tanpa undangan. Kuota berlaku per akun dan peserta hanya dapat mengakses profil serta hasil analitik miliknya. Disetujui melalui PV-R48. Pengguna mendaftar dan masuk dengan email dan kata sandi. GoTalk mengirim tautan verifikasi ke email yang didaftarkan. Pendaftaran selesai saat verifikasi email berhasil dan kuota gratis langsung aktif. Metode ini tercatat pada PV-R61. Akses pengelola pilot terbatas pada statistik penggunaan, biaya, dan gangguan. Profil dan hasil analitik pribadi hanya dapat diakses oleh pemilik akun (PV-R64).

## Persetujuan konteks sesi

Pengguna dapat mengaktifkan **Gunakan jawaban saya sebagai konteks saran AI** secara terpisah per sesi saat mikrofon analisis aktif. Pilihan ini awalnya nonaktif. Saat dicabut, keluarkan fakta yang hanya bersumber dari mikrofon beserta turunannya dari konteks saran. Pertanyaan wawancara berasal dari tab Meet. Lihat [PRD-M06](../modules/PRD-Context-Engine.md).

## Alur pengguna

Daftar dengan email dan kata sandi → verifikasi melalui tautan email → masuk ke akun pribadi → tawarkan izin mikrofon pada login pertama → isi profil dan konteks pekerjaan → tinjau fakta, termasuk hasil ekstraksi CV PDF jika digunakan → pilih latihan atau wawancara langsung di Google Meet → konfirmasi izin wawancara dan pilih tab Meet dengan audio, atau izinkan mikrofon untuk latihan → mulai, lihat status, dan akhiri sesi → beri penilaian manfaat dan tinjau analisis yang tersedia.

## Sumber audio di browser

- **Login pertama** — Tawarkan akses mikrofon dengan penjelasan tujuan penggunaan serta pilihan **Izinkan mikrofon** dan **Lewati**. Pengguna dapat melanjutkan ke situs tanpa memberikan izin. Akses mikrofon dapat diminta kemudian saat pengguna memilih fitur yang memerlukannya (PV-R77).
- **Latihan** — Jalankan sesi di situs GoTalk dengan mikrofon yang diizinkan pengguna untuk latihan bersuara.
- **Wawancara langsung** — Setelah pengguna mengonfirmasi izin asistensi, minta pengguna memilih tab Google Meet dan mengizinkan audio tab. Mikrofon GoTalk bersifat opsional. Gunakan mikrofon hanya saat pengguna memilih analisis jawaban dan mengizinkan akses mikrofon untuk sesi. Saat izin mikrofon dilewati atau ditolak, asistensi tetap berjalan dari audio tab yang diizinkan. Proses audio yang diperlukan untuk sesi. Gunakan indikator penangkapan aktif dan hentikan pengambilan saat sesi diakhiri atau berbagi dihentikan.
- **Kriteria uji** — Pada Chrome di Windows, verifikasi audio berasal dari tab yang dipilih, panggilan tetap terdengar, dan video tidak dikirim atau disimpan. Uji penolakan izin, pilihan tanpa audio, serta berbagi yang dihentikan. Pertahankan kuota jika asistensi belum berhasil dimulai sesuai PRD-09.

## Kebutuhan fungsional

ID dan rumusan berikut berasal dari [Cakupan Produk MVP](Product-Scope-MVP.md). ID ini menjadi acuan PRD modul dan pengujian.

| ID | Kemampuan | Kebutuhan |
|---|---|---|
| MVP-F01 | Profil kandidat, deskripsi, dan konteks pekerjaan | Pengisian profil kandidat beserta deskripsinya tetap tersedia; proyek, organisasi, magang bila ada, keterampilan, dan deskripsi pekerjaan dapat ditinjau, diperbaiki, serta dikonfirmasi pengguna. PDF pada MVP-F11 adalah pelengkap; data yang tidak ada tidak diisi AI sebagai fakta | MVP-D03; PV-D01, PV-D03, PV-D04; PV-A06, PV-A07, PV-A10 |
| MVP-F02 | Persiapan dasar sebelum sesi | Pengguna meninjau ringkasan fakta yang relevan dengan pekerjaan dan melengkapi konteks yang kurang. Kemampuan ini terpisah dari latihan AI lengkap pada MVP-F13; tidak otomatis menjanjikan skor kesiapan yang belum ditetapkan | PV-D02; PV-A03, PV-A05, PV-A06 |
| MVP-F03 | Bahasa bantuan | Pengguna dapat menggunakan Bahasa Indonesia atau Inggris untuk pertanyaan dan bantuan. Percakapan campuran masuk skenario evaluasi kualitas; hasil yang meragukan ditandai, bukan diklaim selalu akurat | PV-D05; PV-A04, PV-A12 |
| MVP-F04 | Pengelolaan sesi dan otorisasi | Mulai sesi adalah tindakan aktif; status pengambilan audio terlihat, kontrol berhenti tetap dapat dijangkau, dan akhir sesi menghentikan pengambilan audio. Konteks yang melarang asistensi tidak dilayani. Rincian pembuktian izin perlu ditetapkan dalam PRD | PV-D02; PP-01, PP-05; PV-A14 |
| MVP-F05 | Pemahaman pertanyaan dan konteks jawaban sesi | Pertanyaan serta jawaban kandidat yang diperlukan untuk analisis berasal dari data sesi yang tersedia secara sah dan dapat ditinjau. Sumber serta cara memperolehnya ditentukan dalam PRD/ADR; tidak berarti menyimpan audio mentah secara bawaan. Ketidakpastian ditampilkan; saran AI bukan bukti jawaban yang benar-benar diucapkan | MVP-D04; PV-D02, PV-D05; PV-A01, PV-A04 |
| MVP-F06 | Saran yang didasarkan pada fakta | Saran memakai fakta kandidat yang telah dikonfirmasi dan konteks pekerjaan. Jika fakta tidak cukup atau relevansi meragukan, tampilkan keterbatasan, bukan pengalaman, angka pencapaian, atau kualifikasi rekaan | PV-D01, PV-D02; PP-02, PP-03, PP-09; PV-A06, PV-A07 |
| MVP-F07 | Jawaban Hibrida yang mudah dibaca | Jawaban ringkas menjadi tampilan utama; jawaban panjang tersedia hanya ketika pengguna membutuhkan. Rincian tidak menutupi kontrol sesi atau menjadi respons lisan otomatis. Pada wawancara langsung, tampilkan maksimal tiga poin inti secara default dan sediakan tombol **Lihat detail** untuk penjelasan yang lebih lengkap (PV-R63) | MVP-D02; PV-D07; PP-04; PV-A09, PV-A15 |
| MVP-F08 | Akhir sesi dan penilaian manfaat | Setelah wawancara berakhir, tawarkan penilaian manfaat satu kali per sesi. Kaitkan pengguna, sesi, dan penilaiannya secara konsisten agar pengguna unik mingguan tidak dihitung ganda. Belum menilai berbeda dari tidak terbantu; tidak ada penilaian awal bulan atau ukuran kelulusan. Tampilkan pertanyaan “Apakah GoTalk membantumu dalam wawancara ini?” dengan pilihan **Ya**, **Tidak**, dan **Lewati**. **Lewati** berarti belum menilai. Hanya jawaban **Ya** berkontribusi pada jumlah pengguna unik yang terbantu per minggu (PV-R64). | PV-D09; PV-A08, PV-A16 |
| MVP-F09 | Kendali dan minimisasi data | Jelaskan data yang diproses dan hindari penyimpanan audio mentah secara bawaan. Data analitik mengikuti empat kelompok data pada MVP-AN06, disimpan sampai pengguna menghapus, dengan penghapusan per sesi atau seluruh riwayat. Kebijakan profil, PDF, transkrip, data jawaban, dan penilaian manfaat tidak otomatis mengikuti retensi analitik; dirinci dalam PRD | MVP-D06, MVP-AN06–MVP-AN08; PP-01, PP-05, PP-06; PV-A13, PV-A14 |
| MVP-F10 | Kegagalan yang jelas dan batas penggunaan | Koneksi/layanan gagal atau batas penggunaan tercapai ditampilkan secara jelas; jangan menyajikan saran lama sebagai jawaban baru. Kontrol berhenti tetap berfungsi. Jenis batas dan angkanya menunggu P01-04; tidak ada janji penggunaan tanpa batas | PP-07, PP-08, PP-09; PV-D10; PV-A09 |
| MVP-F11 | Unggah CV PDF sebagai pelengkap | Hanya format PDF masuk cakupan unggah; hasil baca ditinjau sebelum menjadi fakta profil. Kegagalan, hasil kosong, atau konflik dengan profil tidak menyebabkan pengarang data atau penimpaan tanpa konfirmasi. Pengisian profil tetap dapat digunakan tanpa unggahan. Batas ukuran/halaman serta penanganan PDF hasil pindai atau terlindungi belum ditetapkan; DOCX tidak termasuk | MVP-D03; PP-02, PP-03, PP-06; PV-A06, PV-A07 |
| MVP-F12 | Analisis otomatis kualitas jawaban setelah sesi | Analisis memakai pertanyaan dan jawaban aktual yang tersedia secara sah, bukan saran AI yang diasumsikan diucapkan. Hasil untuk analitik menilai relevansi, struktur, dan kejelasan dengan skor angka disertai penjelasan; skala, bobot, serta rubrik rinci belum ditetapkan. Bukti kurang harus ditandai atau analisis ditahan. Analisis bukan fakta pasti, respons manfaat PV-D09, atau prediksi kelulusan; laporan lengkap ditunda | MVP-D04, MVP-D06; MVP-AN02, MVP-AN03; PV-D01, PV-D09; PP-02, PP-06, PP-09; PV-A07, PV-A08 |
| MVP-F13 | Latihan wawancara AI lengkap | Sediakan alur latihan dengan pewawancara AI, pertanyaan, jawaban pengguna, dan umpan balik yang terkait konteks kandidat/pekerjaan. Bentuk interaksi, pertanyaan lanjutan, rubrik, durasi, serta cakupan materi dirinci dalam PRD; bukan dianggap sudah diuji. Sesi wajib diberi label latihan dan tidak masuk hitungan wawancara nyata PV-D09 | MVP-D01; PV-R08; PV-D01, PV-D02, PV-D05; PV-A02–PV-A05, PV-A12 |
| MVP-F14 | Analitik perkembangan | Ikuti MVP-AN01–MVP-AN10 pada bagian 9.1: latihan/nyata terpisah, skor dan penjelasan per sesi untuk tiga aspek, kelompok pembanding kategori pertanyaan + posisi + bahasa, serta minimal tiga sesi sebanding untuk tren. Simpan hanya tanggal, jenis sesi, konteks pekerjaan, dan hasil analisis sampai pengguna menghapus; dukung hapus per sesi/seluruh riwayat. Analisis ulang hanya bila data jawaban masih tersedia secara sah, tanpa otomatis menyimpan jawaban | MVP-D01, MVP-D05, MVP-D06; PV-R08, PV-R09; PP-06, PP-09; PV-A08, PV-A16 |

## Analitik dan siklus hidup data

| ID | Aspek | Kebutuhan | Status sumber |
|---|---|---|---|
| MVP-AN01 | Sumber dan tampilan | Latihan dan wawancara nyata masuk analitik dengan tampilan yang dipisahkan; keduanya tidak digabung sebagai satu jenis sesi | Disetujui |
| MVP-AN02 | Aspek penilaian | Relevansi terhadap pertanyaan, struktur jawaban, dan kejelasan penjelasan. Indikator lain tidak otomatis ditambahkan | Disetujui |
| MVP-AN03 | Bentuk hasil | Skor angka disertai penjelasan; skala dan bobot dirinci di PRD modul analitik. Agregasi dan rubrik rinci dibahas di modul tersebut (PV-R64) | Disetujui |
| MVP-AN04 | Kelompok pembanding | Gabungan jenis/kategori pertanyaan, posisi pekerjaan, dan bahasa yang sama, dengan latihan/nyata tetap dipisahkan sesuai MVP-AN01 | Disetujui |
| MVP-AN05 | Rentang tampilan | Per sesi; ringkasan mingguan, bulanan, atau rentang bebas tidak otomatis menjadi cakupan tambahan | Disetujui |
| MVP-AN06 | Data analitik yang disimpan | Cukup tanggal, jenis sesi, konteks pekerjaan, dan hasil analisis. Ini bukan persetujuan menyimpan teks pertanyaan, jawaban lengkap, atau audio mentah sebagai riwayat analitik | Disetujui |
| MVP-AN07 | Masa simpan | Sampai pengguna menghapusnya; tidak menetapkan kedaluwarsa berdasarkan umur data analitik. Kebijakan ini khusus data analitik pada MVP-AN06, bukan otomatis semua jenis data produk | Disetujui |
| MVP-AN08 | Cakupan penghapusan | Tersedia penghapusan per sesi dan seluruh riwayat analitik sekaligus; data terhapus tidak ditampilkan kembali atau dipakai lagi untuk tren/analisis ulang | Disetujui |
| MVP-AN09 | Minimum untuk tren | Minimal tiga sesi sebanding. Bila belum terpenuhi, tampilkan data belum cukup untuk tren; hasil individual per sesi tetap dapat ditampilkan bila tersedia dan valid | Disetujui |
| MVP-AN10 | Perubahan metode penilaian | Dianalisis ulang apabila data jawaban masih tersedia secara sah dan konteks yang diperlukan untuk penilaian memadai. Bila tidak tersedia, tidak cukup, atau telah dihapus, analisis ulang tidak dilakukan dan keterbatasannya ditampilkan; jawaban tidak direkonstruksi dari skor atau saran AI | Disetujui |

- Dalam wawancara langsung, gunakan audio mentah untuk transkripsi dan transkrip lengkap sebagai konteks selama sesi. Hapus keduanya otomatis saat sesi berakhir. Riwayat penggunaan, jika disimpan, hanya berisi tanggal dan durasi. Hasil analitik mengikuti MVP-AN06. Periksa retensi penyedia sebelum penerapan.
- Hapus file CV asli setelah informasi relevan berhasil diekstrak. Pengguna dapat meninjau, mengedit, dan menghapus profil hasil ekstraksi.
- Saat menutup sesi wawancara langsung, GoTalk menghentikan pengambilan audio dan memproses analisis dari konteks sementara yang tersedia secara sah. Audio mentah dan transkrip lengkap dihapus otomatis ketika sesi berakhir. Pengguna hanya dapat melihat hasil analitik setelah sesi, sesuai MVP-AN06. Disetujui melalui PV-R46. Ketersediaan analisis ulang mengikuti aturan sumber data pada cakupan MVP.

## Aturan penggunaan dan bisnis

- Pilot gratis menggunakan pendaftaran umum. Setiap akun yang berhasil didaftarkan melalui jalur umum langsung memperoleh kuota gratis tanpa aktivasi manual atau undangan. Disetujui melalui PV-R49. Simulasi biaya P01-04 memakai lima peserta dengan batas biaya tunai Rp500.000 per bulan. Kuota gratis diberikan satu kali per akun saat pendaftaran dan tidak diperbarui setiap bulan. Jatah mencakup satu wawancara langsung maksimal 30 menit dan hingga dua latihan dengan total 20 menit. (PV-R53) Tampilkan sisa sesi dan menit sebelum mulai. Saat menit habis, asistensi berhenti dan panggilan tetap berjalan.
- Harga dan ketentuan eksperimen komersial mengikuti [Biaya AI & Model Bisnis](AI-Cost-Business-Model.md), termasuk sesi satuan Rp50.000 hingga 30 menit, langganan promo Rp75.000 lalu Rp100.000, sesi tambahan Rp65.000 hingga 60 menit, dan 1 Month Pass Rp249.000 untuk 30 hari. Pembayaran dan penagihan berada di luar cakupan MVP sesuai PV-R08.

## Perilaku AI, keamanan, dan keandalan

| ID | Kebutuhan | Kriteria penerimaan |
|---|---|---|
| PRD-01 | Minta konfirmasi izin pada setiap sesi langsung (RISK-01). | Sesi langsung tertahan tanpa konfirmasi. Latihan tersedia. |
| PRD-02 | Dasarkan klaim pada fakta kandidat (RISK-03). Saat informasi kurang, nyatakan keterbatasannya dan tawarkan kerangka bila berguna. | Pertanyaan tentang pengalaman yang tidak tercantum tidak menghasilkan klaim baru. |
| PRD-03 | Tampilkan gangguan audio, pertanyaan tidak jelas, atau layanan AI tidak tersedia (RISK-04 dan RISK-06). | Dalam simulasi gangguan, tahan saran tanpa menutup panggilan. Saran dapat dilanjutkan setelah pertanyaan kembali terbaca dan layanan tersedia. |
| PRD-04 | Batasi akses kunci utama ke layanan server yang berwenang. Token sementara dapat dipakai jika didukung penyedia (RISK-06). | Periksa akses dan uji prosedur pencabutan serta penggantian kunci sebelum pemulihan layanan terdampak. |
| PRD-06 | Proses analisis dari konteks sementara saat menutup sesi wawancara langsung (PV-R46). | Setelah sesi berakhir, hasil analitik yang tersedia dapat ditampilkan sesuai MVP-AN06. Audio mentah dan transkrip lengkap sudah dihapus. |
| PRD-07 | Tangani kegagalan analisis saat menutup sesi (PV-R47). | Jika analisis gagal saat sesi ditutup, GoTalk tetap menghapus audio mentah dan transkrip lengkap ketika sesi berakhir, lalu menampilkan status “Analisis tidak tersedia”. |
| PRD-11 | Tampilkan hasil latihan yang terputus berdasarkan jawaban yang telah diterima (PV-R60). | Jika latihan ditutup otomatis karena koneksi putus selama 5 menit, GoTalk menampilkan umpan balik dari jawaban yang sudah diterima jika datanya cukup, dengan label “Latihan terputus”. Jika datanya belum cukup, tampilkan “Analisis tidak tersedia”. |
| PRD-05 | Terapkan aturan retensi sesi dan CV (RISK-02). | Periksa penghapusan audio dan transkrip saat sesi berakhir serta penghapusan CV setelah ekstraksi berhasil. Pengguna dapat menghapus profil hasil ekstraksi. |
| PRD-08 | Sediakan pendaftaran umum dengan akun pribadi (PV-R48). | Peserta dapat mendaftar tanpa undangan. Kuota dihitung per akun dan akses ke profil atau analitik akun lain ditolak. |
| PRD-09 | Aktifkan kuota gratis saat pendaftaran berhasil (PV-R49 dan PV-R61). | Setelah verifikasi email berhasil, akun baru langsung memiliki kuota gratis dan dapat melihat sisa sesi serta menit. Pergantian bulan tidak menambah kuota gratis (PV-R53). Sisa kuota gratis berlaku sampai habis tanpa tanggal kedaluwarsa. Pemeriksaan anggaran bulanan tetap berlaku saat pengguna meminta sesi baru. (PV-R54) Jatah satu sesi wawancara gratis terpakai saat GoTalk berhasil memulai asistensi. Jika koneksi gagal sebelum asistensi dimulai, jatah tetap utuh. Setelah asistensi dimulai, sesi tetap terhitung meskipun pengguna mengakhirinya sebelum batas 30 menit. (PV-R55) Jika koneksi putus setelah asistensi wawancara gratis dimulai, pengguna dapat menyambung kembali ke sesi yang sama tanpa memakai jatah tambahan, selama 30 menit sejak asistensi pertama dimulai belum habis. Waktu tetap berjalan saat koneksi putus. (PV-R56) Jatah satu sesi latihan gratis terpakai saat latihan berhasil dimulai. Jatah menit berkurang sesuai waktu latihan aktif. Jika latihan gagal dimulai, jatah sesi dan menit tetap utuh. (PV-R57) Jika koneksi putus saat latihan gratis berlangsung, pengguna dapat menyambung kembali ke sesi yang sama tanpa memakai jatah sesi tambahan. Penghitungan menit dijeda saat koneksi putus dan diteruskan saat latihan kembali aktif. (PV-R58) Latihan gratis dapat disambung kembali dalam 5 menit sejak koneksi putus. Jika jangka waktu tersebut habis, sesi ditutup otomatis. Sisa menit tetap tersedia untuk latihan berikutnya selama pengguna masih memiliki jatah sesi. (PV-R59) |
| PRD-10 | Kendalikan sesi gratis saat pemakaian mendekati anggaran (PV-R50). | Jika pemakaian aktual mendekati anggaran uji coba Rp500.000 per bulan, GoTalk boleh menahan sementara sesi gratis baru. Sesi yang sedang berjalan dapat diselesaikan dan pendaftaran umum tetap terbuka. Tahan sesi gratis baru jika biaya yang sudah terpakai ditambah perkiraan biaya tersisa untuk menyelesaikan sesi aktif dan biaya sesi yang diminta melampaui Rp500.000 pada bulan berjalan. (PV-R51) GoTalk memeriksa ulang anggaran berdasarkan PV-R51 setiap kali pengguna meminta sesi gratis baru. Sesi dapat dimulai kembali pada bulan yang sama jika anggaran mencukupi dan pengguna masih memiliki kuota. Jika anggaran belum cukup, tampilkan “Sesi gratis sementara tidak tersedia” dan pertahankan kuota karena sesi belum dimulai. (PV-R52) |
| PRD-12 | Dukung pendaftaran dan masuk dengan email dan kata sandi serta verifikasi melalui tautan email (PV-R61). | Setelah mendaftar, pengguna menerima tautan verifikasi. Verifikasi yang berhasil menyelesaikan pendaftaran dan memicu aktivasi satu kali kuota gratis. Setelah verifikasi, pengguna dapat masuk dengan email dan kata sandinya. |
| PRD-13 | Fitur Lupa Kata Sandi tersedia sejak uji coba. Pengguna dapat membuat kata sandi baru melalui tautan yang dikirim ke email terverifikasi miliknya. (PV-R62) | Pemilik akun yang lupa kata sandinya dapat meminta tautan melalui email terverifikasi, menetapkan kata sandi baru, dan masuk dengan kata sandi baru. |
| PRD-14 | Saat wawancara langsung, saran GoTalk menampilkan maksimal tiga poin inti secara default. Tombol **Lihat detail** membuka penjelasan yang lebih lengkap. (PV-R63, MVP-F07) | Setiap saran menampilkan maksimal tiga poin inti pada tampilan awal. Penjelasan terbuka saat pengguna memilih **Lihat detail**, dengan kontrol sesi tetap dapat dijangkau. |
| PRD-15 | Tanyakan manfaat satu kali setelah sesi wawancara langsung yang berizin selesai (MVP-F08, PV-D09, PV-R64). | **Ya** memenuhi kondisi penilaian manfaat untuk pengguna unik mingguan. Beberapa jawaban **Ya** dari akun yang sama pada minggu yang sama dihitung satu kali. **Tidak** disimpan sebagai penilaian negatif dan **Lewati** sebagai belum menilai. |
| PRD-16 | Nilai relevansi, struktur, dan kejelasan jawaban (MVP-AN02, MVP-AN03, PV-R64). | Hasil yang tersedia mencakup skor dan penjelasan untuk ketiga aspek. Skala dan bobot ditetapkan di modul analitik. |
| PRD-17 | Batasi akses pengelola pilot pada statistik penggunaan, biaya, dan gangguan (PV-R64). | Pengelola dapat melihat statistik pilot. Akses profil dan hasil analitik pribadi hanya diberikan kepada pemilik akun. |
| PRD-18 | Tawarkan izin mikrofon saat login pertama dan jadikan mikrofon opsional saat wawancara langsung (PV-R77). | Setelah login pertama, pengguna dapat mengizinkan atau melewati akses mikrofon. Wawancara berizin dengan audio tab yang tersedia dapat berjalan tanpa akses mikrofon. Jika izin mikrofon menjadi penyebab analisis tidak tersedia, hasil sesi menampilkan “Analisis jawaban tidak tersedia karena akses mikrofon tidak diizinkan untuk sesi ini.” |

## Pengukuran dan keputusan terbuka

Ukur manfaat yang dilaporkan setelah wawancara sesuai PV-D09, kualitas dan latensi saran, pertanyaan terlewat, serta biaya aktual. Tetapkan target angka setelah bukti uji coba tersedia sesuai PV-D10. Rinci metode pengukuran, rubrik analitik, penyedia AI, dan pilihan teknis pada dokumen modul atau ADR yang sesuai. Catat keputusan baru sebelum mengubah cakupan yang disetujui.

Acuan tambahan: [Visi Produk](Product-Vision.md), [Analisis Pasar & Pesaing](Market-Competitor-Analysis.md), [Daftar Risiko](Risk-Register.md), dan [Log Peninjauan](supporting/product-vision/Review-Log.md).

| Versi | Tanggal | Perubahan |
|---|---|---|
| 0.1.0 | 2026-12-07 | Draf awal melalui PV-R45. |
| 0.2.0 | 2026-12-07 | PV-R46 menetapkan alur analisis dan penghapusan data wawancara langsung. |
| 0.3.0 | 2026-12-07 | PV-R47 menetapkan penanganan kegagalan analisis saat sesi ditutup. |
| 0.4.0 | 2026-12-07 | PV-R48 menetapkan akun pribadi dan pendaftaran umum sejak tahap awal. |
| 0.5.0 | 2026-12-07 | Catat aktivasi langsung kuota gratis melalui PV-R49. |
| 0.6.0 | 2026-12-07 | Catat penahanan sementara sesi gratis baru (PV-R50). |
| 0.7.0 | 2026-12-07 | PV-R51 menetapkan perhitungan sebelum menerima sesi gratis baru. |
| 0.8.0 | 2026-12-07 | PV-R52 menetapkan pembukaan kembali sesi gratis dan perlindungan kuota. |
| 0.9.0 | 2026-12-07 | PV-R53 menetapkan kuota gratis satu kali per akun. |
| 0.10.0 | 2026-12-07 | PV-R54 menetapkan masa berlaku kuota gratis hingga habis. |
| 0.11.0 | 2026-12-07 | PV-R55 menetapkan kapan jatah wawancara gratis terpakai. |
| 0.12.0 | 2026-12-07 | PV-R56 menetapkan aturan penyambungan ulang sesi wawancara gratis. |
| 0.13.0 | 2026-12-07 | PV-R57 menetapkan penghitungan kuota latihan gratis. |
| 0.14.0 | 2026-12-07 | PV-R58 menetapkan penyambungan ulang latihan gratis. |
| 0.15.0 | 2026-12-07 | PV-R59 menetapkan batas penyambungan ulang latihan gratis. |
| 0.16.0 | 2026-12-07 | PV-R60 menetapkan umpan balik dan status analisis untuk latihan yang terputus. |
| 0.17.0 | 2026-12-07 | PV-R61 menetapkan email dan kata sandi serta verifikasi melalui tautan. |
| 0.18.0 | 2026-12-07 | PV-R62 menetapkan fitur Lupa Kata Sandi melalui email terverifikasi. |
| 0.19.0 | 2026-12-07 | PV-R63 menetapkan tampilan ringkas saran dan akses ke detail. |
| 1.0.0 | 2026-12-07 | PV-R64 menetapkan penilaian manfaat, arah rubrik, dan batas akses pengelola pilot serta menutup P01-06. |
| 1.1.0 | 2026-12-08 | Catat platform web, alur izin audio browser, serta cakupan awal latihan dan Google Meet melalui PV-R71. |
| 1.2.0 | 2026-12-09 | Tetapkan penawaran izin saat login pertama, mikrofon opsional saat wawancara, dan penjelasan hasil sesi melalui PV-R77. |
