---
title: Arsitektur Informasi GoTalk
version: 1.0.0
status: Disetujui
owner: Pemilik Produk
---

# Arsitektur informasi GoTalk

Dokumen P03 ini memetakan 22 keputusan IA dan penambahan FAQ publik ke halaman, hak akses, dan perpindahan pengguna. Rute menjadi acuan awal untuk P04. Teks FAQ adalah draf publik untuk pilot.

## 1. Peta navigasi

```mermaid
flowchart TD
    A["Beranda publik"] --> B["FAQ dan Pusat Bantuan"]
    A --> C["Daftar atau masuk"]
    C --> D["Dashboard"]
    D --> E["Profil"]
    D --> F["Riwayat"]
    D --> G["Pengaturan"]
    D --> H["Tab sesi baru"]
    G --> I["Privasi dan data"]
    H --> J["Wawancara"]
    H --> K["Latihan"]
    J --> L["Hasil sesi"]
    K --> L
    F --> L
```

## 2. Area publik

Semua pengunjung dapat membaca FAQ, bantuan, dan kebijakan tanpa masuk ke akun.

| Tujuan | Rute | Isi dan tindakan |
|---|---|---|
| Beranda | `/` | Pengenalan, cara kerja, fitur, privasi, FAQ, Daftar dan Masuk. |
| Pertanyaan umum | `/#faq` | Enam pertanyaan inti sebelum ajakan pendaftaran terakhir. Tautan **Lihat semua pertanyaan** menuju `/help#faq`. |
| Pusat Bantuan | `/help` | Seluruh FAQ menurut topik dan pilihan **Hubungi kami** di `/help#contact`. Arahkan `/contact` ke bagian ini. |
| Privasi | `/privacy` | Tujuan pengolahan, penyedia, penyimpanan, dan kontrol data. |
| Ketentuan | `/terms` | Aturan penggunaan termasuk izin bantuan AI. |
| Harga | `/pricing` | Aktif setelah persetujuan uji penjualan. Sembunyikan tautan selama pilot gratis. |

### FAQ publik

Gunakan satu sumber teks untuk Beranda dan Pusat Bantuan. Setiap judul pertanyaan berupa tombol yang membuka atau menutup jawaban dengan klik, Enter, atau Spasi. Sampaikan status terbuka kepada pembaca layar dan pertahankan fokus pada pemicu. Tampilkan **Hubungi kami** setelah daftar lengkap. Kanal kontak aktual perlu diisi sebelum publikasi.

#### Beranda dan Pusat Bantuan

**Apa itu GoTalk?**

GoTalk adalah aplikasi web untuk berlatih wawancara dan mendapatkan saran saat wawancara Google Meet yang mengizinkan bantuan AI.

**Apakah saya boleh memakai GoTalk di setiap wawancara?**

Gunakan asistensi langsung hanya jika pewawancara atau penyelenggara mengizinkannya. Sebelum tiap sesi, Anda diminta mengonfirmasi izin tersebut. Jika belum mendapat izin, Anda tetap bisa berlatih mandiri di GoTalk.

**Berapa kuota gratis yang saya dapatkan?**

Setelah email terverifikasi, Anda mendapat satu wawancara hingga 30 menit dan maksimal dua sesi latihan dengan total 20 menit. Kuota diberikan sekali per akun. Sisa kuota berlaku sampai habis dan tidak diperbarui setiap bulan.

**Apakah saya harus mengunggah CV?**

CV bersifat opsional. Anda bisa mengisi profil sendiri atau mengunggah CV dalam format PDF. Tinjau dan konfirmasi informasi yang ingin digunakan untuk saran. GoTalk menghapus file asli setelah informasi berhasil diekstrak.

**Apakah mikrofon harus aktif?**

Latihan suara memerlukan mikrofon. Saat wawancara, GoTalk dapat memberikan saran dari audio tab Meet meski mikrofon GoTalk nonaktif. Jika mikrofon GoTalk mati sepanjang sesi, analisis jawaban Anda tidak tersedia.

**Apa yang disimpan setelah wawancara?**

GoTalk menghapus audio mentah dan transkrip lengkap saat wawancara berakhir. Riwayat analitik memuat tanggal, jenis sesi, konteks pekerjaan, dan hasil analisis. Anda bisa menghapus satu hasil di Riwayat atau seluruh hasil melalui Pengaturan → Privasi & Data.

#### Pusat Bantuan · Memulai dan perangkat

**Bagaimana cara memulai sesi pertama?**

Daftar dengan email dan kata sandi, lalu buka tautan verifikasi. Di Dashboard, pilih Mulai latihan atau Mulai wawancara. Persiapan terbuka di tab baru. Periksa sumber audio dan pilih Mulai sesi saat siap.

**Perangkat apa yang disarankan?**

Untuk wawancara langsung pada tahap awal, gunakan Chrome di laptop atau komputer Windows. Buka Google Meet dan pilih tab rapat beserta audionya saat GoTalk meminta sumber audio.

#### Pusat Bantuan · Kuota dan koneksi

**Kapan kuota saya terpakai?**

Jatah sesi terpakai setelah sesi berhasil dimulai. Jika pemeriksaan audio gagal sebelum itu, jatah tetap utuh. Mengakhiri wawancara lebih awal tetap menggunakan satu sesi.

**Mengapa sesi gratis sementara tidak tersedia meski kuota saya tersisa?**

Selama uji coba, GoTalk membatasi sesi gratis baru ketika anggaran layanan belum mencukupi. Anda bisa mencoba lagi nanti. Kuota tetap utuh jika sesi belum dimulai.

**Apa yang terjadi kalau koneksi terputus?**

Pilih Lanjutkan sesi untuk kembali tanpa memakai jatah tambahan. Pada wawancara gratis, batas 30 menit tetap dihitung sejak sesi dimulai. Pada latihan gratis, waktu latihan dijeda dan Anda punya lima menit untuk menyambung kembali.

#### Pusat Bantuan · Privasi dan dukungan

**Apakah peserta Google Meet bisa melihat panel GoTalk saat saya berbagi layar?**

Ya, panel dan informasi pribadi dapat terlihat jika Anda membagikan seluruh layar. Periksa apa yang Anda bagikan dan ikuti ketentuan wawancara.

**Bagaimana cara mendapatkan bantuan?**

Buka Pusat Bantuan dan pilih Hubungi kami. Jelaskan kendala serta tahap saat masalah terjadi. Hindari menyertakan kata sandi atau isi wawancara.

## 3. Akses akun

| Halaman | Rute | Langkah berikutnya |
|---|---|---|
| Daftar dan masuk | `/register`, `/login` | Pendaftaran mengarah ke verifikasi. Login berhasil membuka Dashboard. |
| Menunggu verifikasi | `/verify-email` | Periksa kotak masuk atau minta tautan baru. |
| Konfirmasi email | `/verify-email/confirm` | Setelah validasi dan pembentukan sesi akun, langsung buka Dashboard, termasuk saat tautan dibuka di browser lain. Tampilkan konfirmasi email dan kuota, lalu tawarkan izin mikrofon yang bisa dilewati. Tautan gagal mengarah ke permintaan ulang. |
| Lupa dan atur ulang kata sandi | `/forgot-password`, `/reset-password` | Kirim tautan ke email terverifikasi, atur kata sandi baru, lalu masuk kembali. |

## 4. Ruang pengguna

Sidebar kiri memuat Dashboard, Profil, Riwayat, dan Pengaturan. Sorot tujuan aktif. Tempatkan menu akun dan keluar di bagian bawah. Pada ponsel, pertahankan akses ke navigasi, profil, dan riwayat.

| Tujuan | Rute | Isi utama |
|---|---|---|
| Dashboard | `/dashboard` | Sisa sesi dan menit per mode, status mikrofon, mulai wawancara atau latihan, kembali ke sesi aktif, maksimal tiga aktivitas terbaru. Jika kosong, tampilkan pilihan mulai sesi. |
| Profil | `/profile` | Nama panggilan, pendidikan, pengalaman, keahlian, sertifikasi, portofolio, proyek, posisi target dan CV PDF opsional. Pengguna meninjau fakta sebelum digunakan. |
| Riwayat | `/history/interviews`, `/history/practices` | Dua tab terpisah. Cari posisi, filter tanggal dan status analisis, buka atau hapus hasil. Jika pencarian kosong, sediakan Hapus filter. |
| Hasil | `/history/:sessionId` | Tanggal, mode, konteks pekerjaan, skor dan penjelasan relevansi, struktur, kejelasan, serta saran perbaikan bila tersedia. Tampilkan alasan jika analisis tidak tersedia. Penilaian manfaat muncul sekali setelah wawancara. |
| Pengaturan | `/settings` | Akses kategori di bawah. |
| Paket & Tagihan | `/billing` | Tampilkan setelah Riwayat saat fitur komersial aktif. |

### Kategori Pengaturan

| Subhalaman | Isi |
|---|---|
| Tampilan · `/settings/appearance` | Tema, ukuran teks, dan preferensi panel sesuai dukungan perangkat. |
| Audio · `/settings/audio` | Izin, pilihan perangkat, dan uji mikrofon. |
| Interaksi · `/settings/interactions` | Gulir otomatis dan notifikasi latihan. |
| Bahasa · `/settings/language` | Antarmuka Indonesia atau Inggris dan preferensi bahasa saran. |
| Akun & Keamanan · `/settings/security` | Email, kata sandi, sesi login, dan keluar dari perangkat lain. |
| Privasi & Data · `/settings/privacy` | Tinjau data, konfirmasi hapus seluruh riwayat, atau autentikasi ulang dan konfirmasi untuk menghapus akun. Bedakan ketiga tindakan hapus profil, riwayat, dan akun. |

## 5. Ruang sesi dan pemulihan

| Mode | Persiapan tab baru | Sesi aktif | Hasil di tab yang sama |
|---|---|---|---|
| Wawancara | `/interview/setup` | `/interview/session/:sessionId` | `/history/:sessionId` |
| Latihan | `/practice/setup` | `/practice/session/:sessionId` | `/history/:sessionId` |

- Periksa kuota dan ketersediaan sebelum persiapan. Konfirmasi izin asistensi sebelum memilih tab Meet. Mikrofon wajib untuk latihan suara. Validasi ulang sebelum mulai sesuai UF-10.
- Dashboard tetap terbuka. Jika tab baru diblokir, tampilkan **Buka tab sesi** dan pertahankan jatah. Menutup Dashboard membiarkan sesi berjalan.
- Selama sesi aktif, sembunyikan sidebar. Floating Mode dan Standard Mode menggunakan satu ID wawancara. Menutup panel mengambang mengembalikan tampilan ke Standard Mode tanpa memulai ulang.
- Jika ada sesi aktif, tampilkan **Kembali ke sesi**. Jika tab sesi ditutup atau dimuat ulang, periksa status server, lalu tawarkan **Lanjutkan sesi** jika masih memenuhi syarat. Perpindahan perangkat memerlukan konfirmasi. Server menegakkan satu sesi aktif per akun.
- Saat pemulihan wawancara gratis, waktu tetap berjalan. Saat latihan gratis terputus, jeda menit dan beri waktu lima menit untuk kembali. Gunakan sesi yang sama tanpa pengurangan jatah ganda.
- Sesi selesai membuka hasil di tab sesi. Jika panel ditutup saat pemrosesan, pemilik dapat membuka hasil atau statusnya melalui Riwayat. Perbarui Dashboard setelah perubahan status, kuota, atau hasil.

### Akses langsung dan kesalahan

| Kondisi | Respons |
|---|---|
| Belum login atau sesi akun habis | Minta login, lalu periksa kembali hak akses sebelum membuka tujuan internal. |
| Akses ditolak | Lindungi data pemilik. Tawarkan kembali ke Dashboard tanpa menampilkan isi sesi. |
| Halaman tidak ditemukan atau hasil dihapus | Tampilkan tujuan yang masih tersedia, misalnya Riwayat atau Beranda. |
| Sesi penggunaan kedaluwarsa | Hentikan pemulihan. Tawarkan hasil yang tersedia bagi pemilik atau kembali ke Dashboard. |
| Gangguan layanan | Jelaskan tahap yang terganggu dan tindakan pemulihan. Periksa status sesi sebelum mencoba mulai kembali. |

## 6. Keputusan yang disetujui

| ID | Keputusan |
|---|---|
| IA-D01 | Sediakan satu Landing Page sederhana sejak MVP. |
| IA-D02 | Tampilkan Pricing setelah uji penjualan berbayar disetujui. |
| IA-D03 | Gabungkan FAQ lengkap dan kontak dalam Pusat Bantuan. Beranda memuat FAQ dasar. |
| IA-D04 | Gunakan sidebar empat menu dan akun di bawah sesuai Figma. |
| IA-D05 | Tampilkan maksimal tiga sesi terbaru pada Dashboard. |
| IA-D06 | Integrasikan Knowledge Base ke Profil. |
| IA-D07 | Satu profil utama per akun pada MVP. |
| IA-D08 | Bandingkan fakta CV baru dengan profil yang ada. Tinjau konflik dan minta konfirmasi sebelum mengganti data. Pertahankan profil ketika ekstraksi gagal. |
| IA-D09 | Izinkan perubahan konteks pekerjaan per sesi tanpa menimpa profil utama. |
| IA-D10 | Cari riwayat berdasarkan posisi, lalu filter tanggal dan status analisis. |
| IA-D11 | Gunakan struktur hasil yang sama saat penutupan dan saat dibuka dari Riwayat. |
| IA-D12 | Tunda ekspor hasil PDF sampai cakupannya disetujui dalam modul analitik. |
| IA-D13 | Gunakan submenu internal Pengaturan. |
| IA-D14 | Sediakan antarmuka Indonesia dan Inggris. Bahasa Indonesia menjadi pilihan awal. |
| IA-D15 | Tampilkan sesi login dan tindakan keluar dari perangkat lain. |
| IA-D16 | Tempatkan hapus akun di Privasi & Data dengan autentikasi ulang dan konfirmasi. |
| IA-D17 | Pertahankan tab sesi untuk menampilkan hasil. |
| IA-D18 | Jika pembukaan diblokir, sediakan tombol Buka tab sesi. |
| IA-D19 | Sinkronkan status sesi, kuota, dan riwayat Dashboard secara otomatis. |
| IA-D20 | Tampilkan Paket & Tagihan saat fitur komersial aktif. |
| IA-D21 | Batasi URL sesi aktif pada pemilik terautentikasi dengan sesi yang masih dapat dilanjutkan. |
| IA-D22 | Sediakan tampilan akses ditolak, halaman tidak ditemukan, sesi kedaluwarsa, dan gangguan layanan. |

## 7. Pemeriksaan wireframe

1. Dari Beranda tanpa login, buka jawaban FAQ dengan keyboard, masuk ke daftar lengkap, lalu cari kontak bantuan.
2. Verifikasi akun dan periksa aktivasi kuota satu kali. Coba mulai kedua mode, termasuk saat browser memblokir tab baru.
3. Unggah ulang CV dengan fakta berbeda dan batalkan peninjauan. Pastikan profil lama tetap tersedia.
4. Buka hasil dari Dashboard dan Riwayat. Uji filter kosong, tautan milik akun lain, dan penghapusan hasil.
5. Periksa bahwa harga dan penagihan mengikuti fase komersial. Uji perubahan bahasa, akses sesi login, dan konfirmasi penghapusan akun.

## Acuan

[User Flow](User-Flow.md) · [Status Sesi](Session-States.md) · [Prinsip UX](UX-Design-Principles.md) · [PRD Master](../product/PRD-Master-GoTalk.md) · [Model Data](../architecture/Data-Model-v1.md) · [Wireframe Figma](https://www.figma.com/design/XcFaOoHrDIc0IBVJn2lyIP/Gotalk-Wireframe) · [Roadmap Notion](https://app.notion.com/423fea28236f81a182e6e898b4c12d48)
