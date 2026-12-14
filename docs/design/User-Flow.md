---
title: Alur Pengguna GoTalk
version: 1.0.0
status: Disetujui
approved_at: 2026-12-15
---

# Alur Pengguna GoTalk

Acuan P03-A01–A08 dan UF-01–UF-11 tercatat di [GoTalk Master Development Roadmap](https://app.notion.com/423fea28236f81a182e6e898b4c12d48). Alur MVP mencakup akun, wawancara langsung berizin di Google Meet, latihan suara di situs GoTalk, dan hasil sesi. Target uji awal adalah Chrome di Windows.

## 1. Aktivasi akun dan Dashboard

```mermaid
flowchart TD
    A["Daftar dengan email dan kata sandi"] --> B["Buka tautan verifikasi"]
    B --> C{"Verifikasi berhasil?"}
    C -->|Ya| D["Aktifkan kuota sekali dan buka Dashboard"]
    C -->|Belum| E["Tampilkan status verifikasi"]
    D --> F["Konfirmasi email terverifikasi dan kuota gratis aktif"]
    F --> G["Tawarkan izin mikrofon"]
    G --> H["Aktifkan atau lewati"]
```

Setelah verifikasi berhasil, buka Dashboard dengan sesi akun terautentikasi, termasuk saat tautan dibuka di browser atau perangkat lain. Tampilkan konfirmasi verifikasi dan aktivasi kuota di Dashboard, lalu tawarkan izin mikrofon pada akses pertama. Mekanisme pembentukan sesi akun mengikuti spesifikasi autentikasi.

Pengguna yang melewati atau menolak izin tetap dapat memakai Dashboard. Tampilkan kembali status mikrofon dan aksi untuk mengaktifkannya saat setup audio. Login dengan email dan kata sandi serta pemulihan kata sandi melalui email terverifikasi tetap tersedia.

Dashboard menampilkan **Mulai wawancara**, **Mulai latihan**, serta sisa sesi dan menit per mode. Navigasi utama mencakup Dashboard, Profil, Riwayat, dan Pengaturan. Persiapan, setup audio, panel aktif, dan hasil dibuka dari alur sesi.

## 2. Wawancara langsung berizin

```mermaid
flowchart TD
    A["Mulai wawancara"] --> B{"Kuota dan anggaran tersedia?"}
    B -->|Tidak| C["Tampilkan alasan sesi belum tersedia"]
    B -->|Ya| D["Siapkan konteks dan bahasa"]
    D --> E{"Asistensi AI diizinkan?"}
    E -->|Belum| F["Tawarkan latihan"]
    E -->|Ya| G["Pilih tab Google Meet dengan audio"]
    G --> H{"Audio tab dan transkripsi siap?"}
    H -->|Belum| I["Tetap di setup dan coba lagi"]
    I --> G
    H -->|Ya| J["Validasi ulang dan mulai asistensi"]
    J -->|Validasi gagal| C
    J -->|Berhasil| K["Tampilkan panel wawancara"]
    K -->|Audio tab berhenti| L["Jeda saran dan pilih ulang tab"]
    L -->|Audio pulih dalam batas sesi| K
```

- Periksa ketersediaan sebelum persiapan. Pengguna dapat melanjutkan dengan profil yang belum lengkap. Profil, CV, dan deskripsi pekerjaan membantu personalisasi. Jika fakta kurang, tawarkan kerangka yang dapat diisi pengguna. Pilihan Bahasa Indonesia atau Inggris mengatur bahasa saran. Pemrosesan tetap mendukung percakapan campuran.
- Minta konfirmasi izin asistensi untuk setiap wawancara sebelum berbagi tab. Beri petunjuk untuk membuka Meet. Saat pemilih dibatalkan, tab keliru, atau audio belum tersedia, pertahankan isian selama halaman terbuka dan sediakan **Pilih tab Google Meet**. Tampilkan **Menyiapkan sesi** selama pemeriksaan.
- Validasi ulang kuota dan anggaran di server saat akan memulai. Wawancara mulai ketika server menerima audio tab, transkripsi siap, dan validasi berhasil. Audio tab menjadi sumber saran. Mikrofon GoTalk opsional dan menjadi sumber suara kandidat untuk analisis jawaban. Pengambilan audio menampilkan indikator aktif.
- Selama sesi, tampilkan aktivitas **Mendengarkan**, **Memproses pertanyaan**, atau **Menyiapkan saran**. Tampilkan maksimal tiga poin saran secara default dengan **Lihat detail**. Kontrol **Akhiri sesi** tetap mudah dijangkau.
- Jika berbagi berhenti atau audio tab hilang, jeda saran, beri label **Saran terakhir** pada saran sebelumnya, dan tampilkan **Pilih ulang tab Google Meet**. Hening dengan sumber yang masih aktif tetap berstatus **Mendengarkan**. Saat transkripsi atau AI terganggu, tampilkan penyebab yang diketahui dan tahan saran baru sampai layanan pulih. Panggilan Meet tetap berjalan.
- Pengguna dapat mematikan **Mikrofon GoTalk** selama sesi. Audio tab tetap mendukung saran. Jika audio jawaban yang telah diterima cukup, tampilkan **Analisis sebagian** pada hasil. Jika kurang, jelaskan mengapa analisis jawaban tidak tersedia.

## 3. Latihan wawancara

```mermaid
flowchart TD
    A["Mulai latihan"] --> B{"Kuota dan anggaran tersedia?"}
    B -->|Tidak| C["Tampilkan alasan sesi belum tersedia"]
    B -->|Ya| D["Pilih bahasa dan latihan umum atau posisi target"]
    D --> E{"Mikrofon siap?"}
    E -->|Belum| F["Tetap di setup audio"]
    F --> E
    E -->|Ya| G["Validasi ulang dan tampilkan pertanyaan pertama"]
    G -->|Validasi gagal| C
    G -->|Berhasil| H["Latihan aktif"]
    H -->|Koneksi putus| I["Jeda menit aktif"]
    I -->|Pulih dalam lima menit| H
    I -->|Batas pemulihan habis| J["Tutup dan siapkan hasil"]
```

Latihan suara memerlukan mikrofon. Pengguna dapat memilih Bahasa Indonesia atau Inggris, lalu **Latihan umum** atau **Posisi target**. Deskripsi pekerjaan opsional. Tampilkan **Menyiapkan sesi** sampai mikrofon siap, validasi server berhasil, dan pertanyaan pertama tampil. GoTalk dapat mengajukan pertanyaan lanjutan selama latihan.

## 4. Kuota dan sambung kembali

| Kondisi | Perilaku |
|---|---|
| Kuota gratis | Aktif sekali per akun terverifikasi dan berlaku sampai habis. Jatah awal satu wawancara hingga 30 menit dan hingga dua latihan dengan total 20 menit. |
| Gagal sebelum mulai | Jatah sesi dan menit tetap utuh. Jika anggaran menahan sesi baru sesuai PRD-10, tampilkan **Sesi gratis sementara tidak tersedia**. |
| Sesi berhasil mulai | Gunakan satu jatah sesi untuk satu sesi yang berhasil dimulai. Saat permintaan mulai diulang atau sesi disambung kembali, pertahankan satu pencatatan untuk sesi yang sama. |
| Wawancara gratis terputus | Waktu tetap berjalan dari awal asistensi. Lanjutkan sesi yang sama selama batas 30 menit belum habis, termasuk setelah pemilihan ulang sumber. |
| Latihan gratis terputus | Tampilkan **Menyambung kembali** dan jeda penghitung menit aktif. Lanjutkan sesi yang sama dalam lima menit. Setelah batas itu, tutup sesi. Sisa menit dapat dipakai jika masih ada jatah sesi. |
| Panel dibuka kembali | Jika server masih memiliki sesi yang dapat dipulihkan, tampilkan **Lanjutkan sesi** dan cegah sesi kedua pada akun yang sama. Minta pemilihan tab atau izin mikrofon kembali jika dibutuhkan. Uji batas browser di M0. |

## 5. Akhir sesi dan hasil

```mermaid
flowchart TD
    A["Akhiri sesi"] --> B{"Konfirmasi akhir?"}
    B -->|Lanjutkan| C["Kembali ke panel aktif"]
    B -->|Akhiri| D["Hentikan pengambilan audio"]
    E["Waktu habis atau batas pemulihan latihan habis"] --> D
    D --> F["Menyiapkan hasil"]
    F --> G{"Analisis tersedia?"}
    G -->|Ya| H["Tampilkan hasil"]
    G -->|Tidak| I["Tampilkan status dan alasan"]
    H --> J["Buka kembali melalui Riwayat"]
    I --> J
```

- Konfirmasi manual menawarkan **Lanjutkan sesi** dan **Akhiri sesi**. Jelaskan bahwa mengakhiri GoTalk tidak menutup panggilan Meet. Waktu habis menutup sesi otomatis.
- Hentikan pengambilan dan penerusan audio saat penutupan. Gunakan konteks sementara yang sah untuk menyiapkan hasil. Saat sesi wawancara berakhir, hapus audio mentah dan transkrip lengkap, termasuk jika analisis gagal.
- Jika panel masih terbuka, tampilkan **Lihat hasil** saat hasil siap. Jika panel ditutup, pengguna dapat melihat hasil atau status akhir melalui Riwayat. Analitik mengikuti MVP-AN06–08 dan hanya dapat diakses pemilik akun. Pengguna dapat menghapus hasil per sesi atau seluruh riwayat analitik.
- Jika izin mikrofon dilewati atau ditolak, jelaskan bahwa analisis jawaban tidak tersedia karena mikrofon tidak diizinkan. Jika pemrosesan gagal, tampilkan **Analisis tidak tersedia** dan jelaskan penyebab jika diketahui. Untuk latihan yang ditutup setelah koneksi putus lima menit, gunakan label **Latihan terputus** jika jawaban yang diterima cukup untuk umpan balik. Jika data belum cukup, tampilkan **Analisis tidak tersedia**.
- Tawarkan penilaian manfaat sekali pada halaman hasil wawancara dengan pilihan **Ya**, **Tidak**, dan **Lewati**. Pengguna dapat mengakses hasil tanpa menjawab.

## 6. Skenario penerimaan

| Skenario | Hasil yang diperiksa |
|---|---|
| Verifikasi dari browser lain | Dashboard terbuka dengan sesi terautentikasi, konfirmasi terlihat, kuota aktif sekali, lalu izin mikrofon ditawarkan. |
| Izin asistensi belum dikonfirmasi | Pemilihan tab belum dimulai dan pengguna dapat memilih latihan. |
| Tab tanpa audio atau setup gagal | Sesi belum mulai, kuota utuh, dan pengguna dapat mencoba lagi. Validasi anggaran yang gagal saat mulai juga menjaga kuota. |
| Wawancara tanpa mikrofon | Saran dari audio Meet tetap muncul. Hasil menjelaskan alasan analisis jawaban tidak tersedia. |
| Mikrofon dimatikan di tengah sesi | Saran tetap berjalan. Label hasil membedakan analisis sebagian dari data yang tidak cukup. |
| Tab berhenti dibagikan atau penyedia gagal | Saran baru ditahan, saran lama ditandai, panggilan tetap berjalan, dan sesi yang sama dapat dilanjutkan sesuai batasnya. |
| Pengguna membuka panel lain | Hanya satu sesi aktif per akun. Pemulihan yang berhasil menggunakan sesi yang sama tanpa jatah tambahan. |
| Latihan terputus | Menit aktif dijeda. Sambung ulang dalam lima menit melanjutkan sesi yang sama. Setelah batas habis, hasil parsial muncul jika data cukup. |
| Panel ditutup saat hasil diproses | Hasil atau status akhir tersedia melalui Riwayat. Audio mentah dan transkrip lengkap wawancara dihapus saat sesi berakhir, termasuk pada kegagalan analisis. |

M0 memprioritaskan satu halaman simulasi Meet berizin di Chrome pada Windows. Uji pemilihan tab, saran, jalur tanpa mikrofon, berbagi dihentikan, pemulihan, dan penutupan. Simulasikan penawaran izin saat login pertama. Akun, kuota pilot, dan riwayat persisten merupakan cakupan MVP. Gunakan hasil M0 untuk menilai kelayakan pemulihan sebelum finalisasi desain di P05.

## Acuan repository

- [PRD Master GoTalk](../product/PRD-Master-GoTalk.md)
- [System Architecture](../architecture/System-Architecture.md)
- [Review ADR M0](../architecture/M0-ADR-Review.md)
