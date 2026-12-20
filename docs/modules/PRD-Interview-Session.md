---
document_id: PRD-M08
title: PRD Interview Session GoTalk
version: 1.0.0
status: Disetujui
approved_at: 2026-12-20
phase: P03
---

# PRD-M08 — Interview Session

Server mengelola awal dan akhir sesi, kuota, kendali panel, pemulihan dan akses hasil. Kuota gratis aktif sekali per akun terverifikasi. Dashboard dan panel sesi berada pada tab terpisah. Satu akun dapat memiliki satu sesi aktif.

| Aturan | Wawancara gratis | Latihan gratis |
|---|---|---|
| Jatah | Satu sesi hingga 30 menit | Hingga dua sesi dengan total 20 menit |
| Awal setelah pengguna memilih Mulai sesi dan server memvalidasi | Server menerima audio tab Meet dan transkripsi siap | Mikrofon siap dan panel mengonfirmasi pertanyaan pertama sudah tampil |
| Gangguan | Jam terus berjalan hingga batas sesi. Kehilangan tab Meet menahan saran. | Gangguan jaringan atau mikrofon menjeda menit aktif. Masa pemulihan lima menit. |
| Batas waktu | Tutup ketika waktu wawancara habis. | Tutup ketika menit aktif habis atau masa pemulihan mencapai lima menit. |

Tampilkan peringatan visual tanpa suara pada sisa lima menit, satu menit dan 30 detik. Saat tab kembali aktif, sinkronkan jam dan tampilkan peringatan yang masih relevan.

## Keputusan produk

| ID | Perilaku yang disetujui |
|---|---|
| IS-D01 | Server menetapkan waktu mulai, sisa waktu dan status akhir. Panel menghitung mundur di antara sinkronisasi dan mencocokkan kembali saat tab aktif atau koneksi pulih. |
| IS-D02 | Saat mulai, validasi akun terverifikasi, kuota, anggaran, sesi aktif lain, sumber wajib dan persetujuan mode. Minta konfirmasi asistensi wawancara sebelum pemilihan tab Meet. Izinkan profil kosong atau parsial. |
| IS-D03 | Gunakan identitas percobaan mulai yang sama untuk klik ganda dan permintaan ulang. Catat aktivasi serta penggunaan kuota sebagai satu operasi. Kembalikan ID dan status yang sudah tercatat jika respons pertama hilang. Saat Starting, sediakan **Batalkan**. Pembatalan sebelum aktivasi menjaga kuota utuh. Jika aktivasi tercatat dahulu, tampilkan sesi aktif dan **Akhiri sesi**. |
| IS-D04 | Pada latihan, panel mengonfirmasi pertanyaan pertama telah tampil dan mikrofon siap. Server mencatat awal sekali setelah konfirmasi diterima, termasuk jika pesan atau balasan terlambat. |
| IS-D05 | Jika pengguna mencoba membuka sesi kedua, tampilkan mode aktif, sisa waktu dan **Kembali ke sesi** pada Dashboard. Selesaikan sesi aktif sebelum berganti mode. |
| IS-D06 | Tetapkan satu tab panel sebagai pengendali audio dan perintah sesi. Tab kedua menawarkan **Kembali ke panel aktif** atau **Ambil alih di tab ini**. Setelah pengambilalihan, tolak audio dan perintah tab lama. |
| IS-D07 | Untuk perpindahan perangkat, tampilkan konsekuensi dan minta konfirmasi pada perangkat tujuan. Alihkan kendali pada ID sesi yang sama. Minta akses sumber yang diperlukan dan tampilkan kembali pilihan izin konteks mikrofon terpisah sesuai M06. |
| IS-D08 | **Hentikan audio** langsung melepas semua sumber. Pada wawancara, tampilkan “Audio berhenti. Waktu wawancara tetap berjalan.” Pada latihan, tampilkan sisa masa pemulihan mikrofon. **Akhiri sesi** memakai konfirmasi lalu menutup sesi dan memulai penyiapan hasil. |
| IS-D09 | Setelah refresh atau koneksi pulih, ambil status server dahulu. Pulihkan sisa waktu, kendali dan konteks yang masih tersedia. Minta pemilihan ulang sumber bila perlu. Jika sesi sudah selesai, arahkan ke hasil. |
| IS-D10 | Hitung satu masa pemulihan latihan sejak gangguan pertama. Lanjutkan menit aktif hanya setelah jaringan dan mikrofon pulih. Percobaan gagal memakai tenggat yang sama. Pulih pada 4:59 melanjutkan sesi, tepat 5:00 menutupnya. |
| IS-D11 | Saat STT atau layanan saran terganggu pada wawancara aktif, pertahankan panel dan jam. Jelaskan layanan terdampak, beri label **Saran terakhir** dan lanjutkan dari masukan baru setelah pulih. Catat durasi gangguan untuk evaluasi pilot. |
| IS-D12 | Jika restart server M0 menghilangkan konteks, tampilkan **Sesi tidak dapat dipulihkan**. Sebelum pilot dengan kuota nyata, pastikan catatan aktivasi dan penggunaan kuota dapat diperiksa kembali sebelum menawarkan sesi berikutnya. |
| IS-D13 | Jalankan penutupan sekali, termasuk ketika waktu habis bersamaan dengan tindakan pengguna. Tetapkan waktu akhir, hentikan sumber, penerusan audio dan generasi saran, lalu mulai satu proses analisis. Permintaan ulang mendapat status penutupan yang sama. |
| IS-D14 | Tampilkan **Menyiapkan hasil**. Setelah 10 detik, tawarkan kembali ke Dashboard dan akses hasil melalui Riwayat. Jika analisis gagal, tampilkan **Selesai** dan **Analisis tidak tersedia** beserta alasan yang diketahui. Tetap bersihkan data sementara. |
| IS-D15 | Hitung waktu aktif latihan hingga detik. Setelah latihan pertama memakai 7 menit 30 detik, tampilkan satu sesi dan 12 menit 30 detik tersisa. Kedua batas berlaku bersama. |
| IS-D16 | Tampilkan hanya status akhir dan analitik sesuai PRD Master. Untuk latihan yang terputus, tampilkan **Latihan terputus** beserta umpan balik bila jawaban cukup, atau **Analisis tidak tersedia** bila data kurang. Hapus audio, transkrip lengkap, ringkasan dan cache saran sesuai M01 dan M06, termasuk ketika analisis gagal. |

## Skenario pengujian

Seluruh 15 skenario menunggu pengujian. Gunakan simulasi untuk M0. Periksa pencatatan kuota nyata sebelum pilot.

| ID | Skenario dan hasil yang diperiksa |
|---|---|
| IS-T01 | Mulai wawancara saat audio Meet diterima dan transkripsi siap. Periksa satu sesi aktif dan satu pemakaian kuota. |
| IS-T02 | Uji izin asistensi belum diberikan, tab tanpa audio, transkripsi belum siap dan anggaran habis. Periksa tahap tertahan dan kuota utuh. |
| IS-T03 | Klik Mulai dua kali atau hilangkan respons pertama. Pastikan ID sesi sama dan kuota tercatat sekali. |
| IS-T04 | Batalkan bersamaan dengan aktivasi. Uji kedua urutan dan cocokkan status panel serta kuota dengan keputusan server. |
| IS-T05 | Tunda konfirmasi pertanyaan pertama tampil atau balasannya pada latihan. Jam mulai sekali setelah syarat terpenuhi. |
| IS-T06 | Akhiri latihan pertama setelah 7:30. Dashboard menampilkan satu sesi dengan sisa total 12:30. |
| IS-T07 | Buka tab kedua, uji pengambilalihan, tutup Floating Mode lalu Dashboard. Periksa satu pengendali, satu aliran per sumber, waktu dan kuota. |
| IS-T08 | Alihkan sesi ke perangkat lain. Periksa konfirmasi, izin sumber dan penolakan kiriman serta perintah lama. |
| IS-T09 | Hentikan audio wawancara, refresh dan pilih ulang tab. Waktu terus berjalan, ID sesi tetap sama. |
| IS-T10 | Putuskan mikrofon dan jaringan latihan secara berurutan. Pulihkan kedua sumber pada 4:59 dan 5:00 dalam percobaan terpisah. Periksa tenggat dan menit aktif. |
| IS-T11 | Putuskan layanan STT dan layanan saran secara terpisah. Periksa pesan, label hasil lama dan kelanjutan dari audio baru. |
| IS-T12 | Lewati ambang 5 menit, 1 menit dan 30 detik termasuk di latar belakang. Cocokkan peringatan dan sisa waktu dengan server. |
| IS-T13 | Akhiri sesi tepat saat waktu habis. Periksa satu penutupan, satu proses analisis dan penghentian semua sumber. |
| IS-T14 | Tutup panel saat analisis berjalan. Uji hasil berhasil, analisis gagal dan latihan terputus dengan data cukup atau kurang. Periksa hasil di Riwayat serta pembersihan data. |
| IS-T15 | Restart server saat sesi aktif. Verifikasi pesan keterbatasan M0. Sebelum pilot, periksa catatan kuota sebelum menawarkan sesi berikutnya. |

## Paket revisi wireframe

Setelah 12 PRD modul inti selesai, sertakan tiga perubahan pada revisi Figma.

- **Dashboard** menampilkan sesi aktif, akses kembali ke panel, serta sisa sesi dan menit latihan.
- **Panel sesi** menampilkan pilihan pengambilalihan kendali dan hitung mundur pemulihan latihan.
- **Halaman hasil** menampilkan status analisis serta akses melalui Riwayat ketika pengguna meninggalkan panel.

## Acuan

[Session States](../design/Session-States.md) · [User Flow](../design/User-Flow.md) · [PRD Master](../product/PRD-Master-GoTalk.md) · [Audio Capture](PRD-Audio-Capture.md) · [Context Engine](PRD-Context-Engine.md)
