---
title: Prinsip Desain UX GoTalk
version: 1.0.0
status: Disetujui
owner: Pemilik Produk
---

# Prinsip desain UX GoTalk

Saat mengikuti wawancara berizin, kandidat perlu membaca inti saran sambil mendengarkan pewawancara. Setiap layar punya satu tujuan utama. Tampilkan informasi secara bertahap, pertahankan kendali pengguna atas audio dan kuota, dan gunakan istilah yang konsisten di semua mode.

## Persetujuan konteks sesi

Pengguna dapat mengaktifkan **Gunakan jawaban saya sebagai konteks saran AI** secara terpisah per sesi saat mikrofon analisis aktif. Pilihan ini awalnya nonaktif. Saat dicabut, keluarkan fakta yang hanya bersumber dari mikrofon beserta turunannya dari konteks saran. Pertanyaan wawancara berasal dari tab Meet. Lihat [PRD-M06](../modules/PRD-Context-Engine.md).

## 1. Tata letak dan penyajian

| ID | Keputusan |
|---|---|
| UX-D01 | Dashboard tetap terbuka. Wawancara dan latihan masing-masing dibuka dari Dashboard di tab baru dalam browser yang sama. Untuk wawancara, Floating Mode dibuka dari tab wawancara dan menjadi kandidat tampilan utama MVP. Standard Mode menjadi alternatif yang dapat disandingkan dengan Meet. Uji M0 menentukan tampilan utama final. |
| UX-D02 | Sediakan Compact Mode untuk meringkas panel saat wawancara berlangsung. |
| UX-D03 | Target awal lebar minimum panel 360 px. Uji pada 360, 480, 640, dan 768 px. |
| UX-D04 | Sembunyikan sidebar navigasi utama selama sesi aktif agar ruang baca lebih luas. |
| UX-D05 | Prioritaskan laptop dan desktop untuk wawancara langsung. Dashboard, Profil, dan Riwayat tetap responsif di ponsel. |
| UX-D06 | Tampilkan maksimal tiga poin inti dan tekankan kata kunci penting. |
| UX-D07 | Targetkan 8–15 kata per poin, disesuaikan dengan konteks pertanyaan. |
| UX-D08 | Tampilkan ringkasan pertanyaan terakhir pewawancara di atas saran AI. |
| UX-D09 | Tombol **Lihat detail** membuka uraian yang dapat dilipat kembali di bawah poin utama. |

## 2. Pergantian saran dan fakta kandidat

| ID | Keputusan |
|---|---|
| UX-D10 | Pertahankan saran lama dengan label Saran sebelumnya sampai saran baru mulai tampil. |
| UX-D11 | Maksimal lima pasangan pertanyaan dan saran di memori selama sesi aktif. Sediakan navigasi sebelumnya, berikutnya, posisi, dan Saran terbaru. Gunakan hasil yang tersedia tanpa memanggil AI kembali. Hapus riwayat sementara saat sesi berakhir. |
| UX-D12 | Jika pengalaman belum terkonfirmasi, jelaskan keterbatasan profil dan tampilkan satu **Contoh jawaban jika belum pernah**. Gunakan hanya pengalaman pendukung yang dikonfirmasi. |

**Regenerate Answer** ditunda sampai setelah MVP. **Coba lagi** tersedia secara terbatas untuk kegagalan teknis sesuai SS-D07.

Pengalaman AWS belum tercantum di profil. Gunakan pengalaman terkait yang sudah dikonfirmasi. Ketiadaan informasi di profil tidak membuktikan kandidat belum pernah menggunakan AWS.

**Contoh jawaban jika belum pernah menggunakan AWS**

Saya belum pernah menggunakan AWS secara langsung. Saya pernah mengelola VPS berbasis Linux dan melakukan deployment aplikasi menggunakan Docker. Pengalaman itu memberi saya dasar untuk mempelajari cara menjalankan aplikasi di AWS.

Contoh ini berlaku jika kandidat sudah mengonfirmasi pengalaman VPS, Linux, dan Docker. Jika pengalaman terkait belum tersedia, cukup sampaikan keterbatasan dan langkah belajar yang dapat dipilih kandidat.

## 3. Keterbacaan dan aksesibilitas

| ID | Keputusan |
|---|---|
| UX-D13 | Teks saran 18 px secara default dengan jarak antarbaris 1,5. Pilihan ukuran 16, 18, 20, dan 24 px. |
| UX-D13-A | Gunakan satu font utama yang mudah dibaca. Pilih font final pada P05. |
| UX-D14 | A− dan A+ langsung mengubah ukuran teks saat sesi berjalan. Simpan preferensi otomatis. |
| UX-D14-A | Tata letak menyesuaikan ukuran teks. Gunakan gulir vertikal bila perlu. |
| UX-D15 | Tema awal mengikuti sistem. Tema terang dan gelap dapat dipilih dari Floating Mode sejak MVP. |
| UX-D15-A | Latar solid 100% sebagai default dan cadangan. Uji opasitas latar 90%, 80%, dan 70% di atas video Meet pada M0. Jika didukung, sediakan kontrol di Floating Mode dan simpan preferensi otomatis. Teks, ikon, dan tombol tetap 100%. |
| UX-D16 | Target WCAG 2.2 AA. Uji kontras, pembesaran 200%, fokus yang terlihat, pembaca layar, dan kemudahan menjangkau kontrol. |
| UX-D17 | Semua kontrol dapat diakses dengan keyboard. Uji Alt + ↑/↓ untuk ukuran teks, Alt + ←/→ untuk navigasi saran, dan Esc untuk menutup detail saat panel aktif. Finalisasi setelah uji konflik dengan browser dan Meet di M0. |
| UX-D18 | Padukan ikon, teks, dan warna untuk setiap status. |

## 4. Notifikasi dan interaksi

| ID | Keputusan |
|---|---|
| UX-D19 | Selama wawancara, gunakan notifikasi visual tanpa suara. Suara notifikasi latihan bersifat opsional. |
| UX-D20 | Gunakan transisi ringan. Perubahan warna tombol dan pergantian saran 150 ms, notifikasi dan buka/tutup detail 200 ms, transisi konten Floating Mode 250 ms. Indikator aktivitas tampil selama pemrosesan. Ikuti preferensi reduced motion dan hindari animasi dekoratif. |
| UX-D20-A | Pertahankan ukuran panel saat jawaban bertambah panjang. Gunakan gulir internal. |
| UX-D21 | Tampilkan saran segera per kata atau potongan teks pendek tanpa penundaan efek mengetik. |
| UX-D21-A | Setelah pertanyaan baru terkonfirmasi, hentikan pembuatan saran sebelumnya dan prioritaskan pertanyaan terbaru. Pertahankan teks lama sesuai UX-D10 hingga saran baru mulai tampil. |
| UX-D22 | Informasi hilang setelah 3 detik. Peringatan mengikuti kondisi atau durasi yang relevan. Gangguan kritis tetap terlihat hingga pulih dengan satu tindakan pemulihan utama. |
| UX-D22-A | Tampilkan gangguan dengan prioritas tertinggi. Kelompokkan gangguan lain dalam satu indikator. |
| UX-D23 | Tempatkan banner di bawah header dan di atas pertanyaan. Pastikan saran AI dan tombol Akhiri sesi tetap dapat diakses. |
| UX-D24 | Ikuti konten baru saat pengguna berada di bagian terkini. Pertahankan posisi baca saat pengguna membaca riwayat atau membuka detail. Saat ada pembaruan, sediakan tombol Saran terbaru untuk kembali ke konten terkini. |
| UX-D24-A | Aktifkan gulir otomatis secara default. Pengguna dapat menonaktifkannya melalui pengaturan. |

## 5. Privasi dan kontrol sesi

| ID | Keputusan |
|---|---|
| UX-D25 | Pertahankan indikator pengambilan audio saat pengguna menggulir di Floating Mode dan Standard Mode. Tampilkan ikon dan teks untuk status menghubungkan, aktif, terganggu, terputus, atau nonaktif. |
| UX-D25-A | Dashboard menampilkan banner sesi aktif dan tombol **Kembali ke sesi**. Gunakan sesi yang sama sesuai UF-04. |
| UX-D26 | Pisahkan indikator audio Meet untuk pertanyaan dan mikrofon GoTalk untuk analisis jawaban. Jelaskan fungsi lewat tooltip yang dapat dibuka dengan keyboard. Pengguna dapat mematikan mikrofon GoTalk dan tetap menerima saran dari Meet. Latihan suara memerlukan mikrofon. |
| UX-D26-A | Jika mikrofon dicabut, tampilkan peringatan dan pilihan perangkat pengganti. Wawancara berlanjut dari audio Meet. |
| UX-D27 | Pada penggunaan pertama, jelaskan tujuan audio, pemrosesan oleh penyedia AI, penyimpanan profil dan analitik, serta cara menghapus data. Minta konfirmasi izin asistensi sebelum setiap wawancara dan sebelum memilih tab. Aktifkan tombol mulai setelah izin dan persyaratan sesi terpenuhi. |
| UX-D27-A | Sediakan **Pengaturan → Privasi & Data** untuk meninjau kategori data yang disimpan. |
| UX-D27-B | Sediakan penghapusan per sesi dan seluruh riwayat analitik. Minta konfirmasi sebelum menghapus seluruh riwayat. |
| UX-D28 | Pertahankan **Akhiri sesi** di bawah panel. Saat dipilih, tawarkan **Lanjutkan sesi** atau **Akhiri sesi**. Setelah konfirmasi, hentikan pengambilan dan penerusan audio serta pembuatan saran, proses analisis dari konteks sementara, hapus audio mentah dan transkrip lengkap wawancara, lalu tampilkan hasil atau alasan kegagalan. Penghapusan tetap berlaku jika analisis gagal. |
| UX-D28-A | Tombol X pada Floating Mode mengembalikan panel ke Standard Mode di tab wawancara yang masih aktif. Sesi dan penghitung waktu berlanjut tanpa jatah tambahan. Penutupan tab wawancara mengikuti aturan pemulihan sesi. |
| UX-D29 | Ingatkan pengguna bahwa panel dan informasi pribadi dapat terlihat oleh peserta lain saat seluruh layar dibagikan. |
| UX-D29-A | Tampilkan ringkasan peringatan setiap kali pengguna menyiapkan wawancara. Detail dapat dilipat. |

### Contoh teks persiapan wawancara

> GoTalk memproses audio Google Meet untuk memberi saran. Mikrofon GoTalk bersifat opsional untuk analisis jawaban. GoTalk menghapus audio mentah dan transkrip lengkap saat wawancara berakhir. Hasil analitik tersedia di Riwayat sampai Anda menghapusnya.
>
> Saat Anda membagikan seluruh layar, peserta lain dapat melihat panel GoTalk dan informasi pribadi Anda.
>
> ☐ Saya mengonfirmasi bahwa penggunaan bantuan AI diperbolehkan dalam wawancara ini.

### Konfirmasi akhir manual

> **Akhiri sesi wawancara?**
>
> GoTalk akan menghentikan pengambilan audio dan bantuan AI. Panggilan Google Meet tetap berlangsung.
>
> **Lanjutkan sesi** · **Akhiri sesi**

## 6. Verifikasi desain

- **M0 di Chrome pada Windows** — Gunakan simulasi berizin. Buka dan tutup panel mengambang saat saran mengalir. Periksa kesinambungan audio, waktu, dan identitas sesi. Uji cadangan Standard Mode, konflik pintasan, dan kelayakan opasitas terhadap video di belakang jendela.
- **Berbagi layar** — Untuk kedua mode, bandingkan tampilan peserta lain saat berbagi tab, jendela, dan seluruh layar. Catat hasil pengamatan dan pastikan ringkasan peringatan muncul sebelum sesi.
- **Wireframe dan P05** — Uji lebar panel pada UX-D03, kedua tema, ukuran teks terbesar, pembesaran 200%, navigasi keyboard dan pembaca layar. Pastikan banner, detail panjang, dan riwayat tidak menutupi indikator audio atau kontrol akhir sesi.
- **MVP** — Uji pergantian mikrofon, tombol kembali dari Dashboard, serta pembatalan dan konfirmasi penghapusan riwayat. Verifikasi kebijakan retensi penyedia sebelum menggunakan audio wawancara nyata sesuai ADR-005.

## Acuan

[User Flow](User-Flow.md) · [Status Sesi](Session-States.md) · [Penyimpanan data](../architecture/ADR-004-Data-Storage.md) · [Keamanan dan privasi](../architecture/ADR-005-Security-Privacy.md) · [Roadmap](https://app.notion.com/423fea28236f81a182e6e898b4c12d48)
