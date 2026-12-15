---
title: Status Sesi GoTalk
version: 1.0.0
status: Disetujui
owner: Pemilik Produk
---

# Status sesi untuk wireframe

Gunakan satu status utama di panel. Tampilkan aktivitas AI, sumber audio, dan koneksi sebagai indikator terpisah. Contohnya, panel dapat menampilkan **Berlangsung**, **Menyiapkan saran**, dan **Mikrofon GoTalk nonaktif** bersamaan.

## Peta layar dan tindakan

| ID dan status | Pemicu | Tampilan wireframe | Tindakan pengguna |
|---|---|---|---|
| SS-01 Idle | Dashboard terbuka tanpa sesi aktif | Dashboard dengan kuota per mode | Mulai wawancara atau latihan |
| SS-02 Preparing | Mode dipilih dan kuota serta anggaran tersedia | Persiapan dengan bahasa dan konteks | Isi pilihan, lanjut atau kembali |
| SS-03 Checking Audio | Persiapan selesai | Setup audio dengan status izin dan sumber | Konfirmasi izin asistensi sebelum memilih tab Meet, atau aktifkan mikrofon untuk latihan |
| SS-04 Ready | Sumber wajib siap dan izin terpenuhi | Setup dengan ringkasan mode dan kuota | Mulai sesi atau ubah sumber |
| SS-05 Starting | Pengguna memilih Mulai sesi | Menyiapkan sesi, tombol mulai terkunci | Batalkan selama permintaan masih dapat dibatalkan |
| SS-06 Active | Server mengonfirmasi awal sesi sesuai UF-10 | Panel aktif dengan waktu, audio, aktivitas dan saran atau pertanyaan latihan | Lihat detail, atur mikrofon wawancara, akhiri sesi |
| SS-07 Reconnecting | Koneksi sesi terputus | Panel pemulihan dengan sisa waktu dan status penyambungan | Tunggu, coba lagi bila diperlukan, atau minta akhir sesi |
| SS-08 Ending | Akhir dikonfirmasi atau batas waktu tercapai | Panel penutupan dengan indikator pengambilan audio berhenti | Tunggu penutupan |
| SS-09 Analyzing | Konteks sementara diproses saat penutupan | Menyiapkan hasil | Tunggu atau kembali ke Dashboard |
| SS-10 Completed | Penutupan selesai, termasuk ketika analisis gagal | Halaman hasil atau alasan analisis tidak tersedia | Lihat hasil, buka Riwayat atau kembali ke Dashboard |
| SS-11 Failed | Kegagalan fatal menghentikan alur dan sesi tidak dapat dipulihkan | Layar gangguan dengan alasan dan status penggunaan yang terkonfirmasi | Tinjau alasan atau kembali ke Dashboard |

## Perpindahan utama

```mermaid
flowchart TD
    A["Idle"] --> B["Preparing"]
    B --> C["Checking Audio"]
    C --> D["Ready"]
    D -->|Mulai sesi| E["Starting"]
    E -->|Batal dikonfirmasi| D
    E -->|Sumber gagal| C
    E -->|Kuota ditolak| A
    E -->|Mulai dikonfirmasi| F["Active"]
    F -->|Koneksi putus| G["Reconnecting"]
    G -->|Pulih tepat waktu| F
    G -->|Batas habis| H["Ending"]
    F -->|Akhir dikonfirmasi atau waktu habis| H
    H --> I["Analyzing"]
    I -->|Hasil tersedia atau tidak tersedia| J["Completed"]
    E -->|Gagal fatal| K["Failed"]
    F -->|Gagal fatal| K
    G -->|Gagal fatal| K
```

Jika sumber wajib hilang saat Ready, kembali ke Checking Audio. Jika anggaran menahan sesi baru, tampilkan **Sesi gratis sementara tidak tersedia**. Ketika status server belum diketahui, periksa sesi yang sama sebelum menawarkan mulai ulang. Pada kegagalan fatal, hentikan pengambilan dan penerusan audio serta lepaskan data sementara. Gangguan yang masih dapat dipulihkan mengikuti aturan di bawah.

## Keputusan untuk interaksi

| ID | Perilaku yang disetujui |
|---|---|
| SS-D01 | Setelah audio siap, tunggu pengguna menekan **Mulai sesi**. Validasi ulang kuota dan anggaran di server. |
| SS-D02 | Tawarkan **Batalkan** saat Starting. Jika pembatalan berhasil sebelum sesi aktif, kuota utuh. Jika server telah memulai sesi, tampilkan sesi aktif dengan **Akhiri sesi**. Gunakan hasil server untuk menyelesaikan permintaan yang bersamaan. |
| SS-D03 | Wawancara MVP berjalan tanpa tombol jeda. Mematikan **Mikrofon GoTalk** tetap memungkinkan saran dari tab Meet. |
| SS-D04 | Coba sambungkan otomatis. Tampilkan **Coba lagi** bila pemulihan memerlukan tindakan pengguna. Lanjutkan ID sesi yang sama. |
| SS-D05 | Beri peringatan visual tanpa suara saat sisa waktu melewati 5 menit, 1 menit, dan 30 detik. |
| SS-D06 | Saat pertanyaan baru diproses, beri label **Saran sebelumnya** sampai saran baru mulai tampil. |
| SS-D07 | Jika pembuatan saran gagal, jelaskan penyebab dan tawarkan **Coba lagi** secara terbatas untuk pertanyaan terakhir yang masih relevan. Cegah permintaan ganda dan abaikan respons usang. Batas numerik mengikuti spesifikasi modul penggunaan AI. |
| SS-D08 | Minta konfirmasi sebelum navigasi internal meninggalkan panel aktif. Saat pengguna kembali, tawarkan **Lanjutkan sesi** jika masih memenuhi syarat. |
| SS-D09 | Login di perangkat lain diperbolehkan. Minta konfirmasi eksplisit untuk memindahkan sesi. Satu akun hanya memiliki satu sesi aktif. Hentikan aliran lama saat berpindah dan minta akses sumber baru bila diperlukan. |
| SS-D10 | Setelah 10 detik pemrosesan, beri tahu pengguna bahwa hasil dapat dilihat melalui Riwayat. Uji keterbacaan dan waktu kemunculan pesan. |
| SS-D11 | Jika analisis gagal, tampilkan **Selesai** dengan **Analisis tidak tersedia** dan alasan yang diketahui. |
| SS-D12 | Setelah refresh, periksa sesi aktif di server. Tawarkan pemulihan dan minta ulang akses audio sesuai kebutuhan browser. |

## Indikator panel

Gunakan teks dan ikon bersama warna. Hijau untuk kondisi normal, biru untuk proses, kuning untuk perhatian, merah untuk gangguan, dan abu-abu untuk nonaktif.

| Pemicu | Tampilan dan respons |
|---|---|
| Sumber aktif, termasuk saat hening | Mendengarkan |
| Transkripsi dan deteksi pertanyaan | Memproses pertanyaan |
| Pembuatan dan pengiriman saran | Menyiapkan saran → Menampilkan saran → Saran tersedia. Tampilkan maksimal tiga poin dan **Lihat detail**. |
| Mikrofon ditolak atau dimatikan | Tampilkan status dan **Atur izin** atau **Aktifkan mikrofon**. Latihan suara memerlukan mikrofon. Pada wawancara, jelaskan analisis sebagian atau alasan hasil tidak tersedia sesuai UF-11. |
| Audio Meet hilang | Pertahankan Active selama koneksi sesi tersedia. Jeda saran, tandai **Saran terakhir**, dan tampilkan **Pilih ulang tab Google Meet**. |
| Jaringan lambat atau layanan terganggu | Tampilkan penyebab, tahan saran yang sudah tertinggal, dan lanjutkan dari audio baru saat pulih. Bedakan gangguan transkripsi dari kegagalan menghasilkan saran. |

## Waktu, kuota, dan hasil

- Wawancara gratis mulai saat server menerima audio tab dan transkripsi siap setelah validasi. Batas 30 menit tetap berjalan saat koneksi terputus atau tab dipilih ulang.
- Latihan gratis mulai saat mikrofon siap dan pertanyaan pertama tampil. Jeda menit aktif saat putus. Setelah lima menit tanpa pemulihan, tutup latihan. Tampilkan **Latihan terputus** dengan umpan balik bila data cukup, atau **Analisis tidak tersedia**.
- Setup gagal menjaga jatah tetap utuh. Awal sesi yang berhasil memakai satu jatah. Pemulihan, perpindahan perangkat, dan klik ulang pada permintaan yang sama menggunakan sesi yang sama.
- Konfirmasi akhir manual menyediakan **Lanjutkan sesi** dan **Akhiri sesi**. Waktu habis menutup sesi otomatis. Panggilan Meet tetap berjalan.
- Hentikan pengambilan dan penerusan audio saat penutupan. Hapus audio mentah dan transkrip lengkap wawancara saat sesi berakhir, termasuk jika analisis gagal. Pada MVP, pemilik akun dapat membuka hasil melalui Riwayat.

## Verifikasi

| Tahap | Skenario dan hasil yang diharapkan |
|---|---|
| M0 | Simulasikan Meet berizin tanpa mikrofon. Saran tetap tersedia. Hentikan berbagi lalu pilih ulang tab dan pastikan saran lama tidak tampil sebagai saran baru. |
| M0 | Putuskan koneksi, perlambat transkripsi, dan simulasikan kegagalan AI. Periksa pesan, pemulihan, serta pengabaian respons usang. Catat batas pemulihan setelah refresh dan pergantian sumber di Chrome pada Windows. |
| M0 | Simulasikan akhir normal dan analisis gagal. Verifikasi penghentian aliran, pelepasan konteks, serta Completed pada kedua hasil. |
| MVP | Uji pembatalan bersamaan dengan konfirmasi mulai, dua tab, dan alih perangkat. Pastikan hanya satu sesi dan satu penggunaan jatah saat berhasil mulai. |
| MVP | Uji peringatan waktu, pemulihan latihan sebelum dan saat batas lima menit, serta waktu wawancara yang terus berjalan. |
| MVP | Biarkan proses hasil berjalan lebih dari 10 detik, tinggalkan panel, lalu buka hasil melalui Riwayat pemilik akun. |

## Acuan

[User Flow](User-Flow.md) · [PRD Master](../product/PRD-Master-GoTalk.md) · [System Architecture](../architecture/System-Architecture.md) · [Review ADR M0](../architecture/M0-ADR-Review.md) · [Roadmap P03](https://app.notion.com/423fea28236f81a182e6e898b4c12d48)
