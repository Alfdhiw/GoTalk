---
document_id: PRD-M01
title: PRD Audio Capture GoTalk
version: 1.0.0
status: Disetujui
approved_at: 2026-12-16
owner: Pemilik Produk
phase: P03
---

# PRD-M01 — Audio Capture

Pengguna dapat memilih, memeriksa, mengganti, dan menghentikan sumber audio GoTalk. Pengguna selalu dapat melihat sumber yang aktif, tujuan penggunaannya, dan cara memulihkannya.

## Persetujuan konteks sesi

Pengguna dapat mengaktifkan **Gunakan jawaban saya sebagai konteks saran AI** secara terpisah per sesi saat mikrofon analisis aktif. Pilihan ini awalnya nonaktif. Saat dicabut, keluarkan fakta yang hanya bersumber dari mikrofon beserta turunannya dari konteks saran. Pertanyaan wawancara berasal dari tab Meet. Lihat [PRD-M06](../modules/PRD-Context-Engine.md).

## Ruang lingkup

Target awal adalah Chrome desktop di Windows. M0 menguji kelayakan dengan simulasi berizin, termasuk simulasi validasi dan kuota. MVP menerapkan aturan akun, kuota, anggaran dan pemulihan di server. Persetujuan dokumen ini belum membuktikan hasil uji atau kesiapan pilot. Verifikasi retensi penyedia sebelum menggunakan data sesi nyata.

| Mode | Sumber wajib | Sumber tambahan | Dampak kehilangan sumber |
|---|---|---|---|
| Wawancara berizin | Audio tab Google Meet untuk saran | Mikrofon GoTalk untuk analisis yang dipilih dan konteks sesuai CE-D05 | Kehilangan tab menahan saran. Kehilangan mikrofon hanya memengaruhi analisis kandidat. Waktu tetap berjalan. |
| Latihan bersuara | Mikrofon GoTalk | Tidak ada | Jeda menit aktif dan tawarkan pemulihan selama lima menit. |

## Alur dan batas pemakaian kuota

1. Saat pertama masuk Dashboard, tawarkan **Izinkan mikrofon** dan **Lewati**. Jelaskan tujuan pemeriksaan. Segera tutup trek pemeriksaan setelah selesai. Kedua pilihan tetap memberi akses Dashboard.
2. Buka panel sesi di tab terpisah. Sebelum membuka pemilih tab wawancara, minta konfirmasi bahwa penggunaan asistensi AI diizinkan. Tanpa konfirmasi, blokir pemilihan tab dan mulai sesi. Jelaskan bahwa panel dapat terlihat saat pengguna membagikan seluruh layar.
3. Periksa sumber secara lokal atas tindakan pengguna. Tampilkan indikator per sumber dengan ikon dan teks selama pengambilan, termasuk saat uji lokal. Bedakan **Uji lokal** dari **Mengirim audio**. Saat pengguna membatalkan persiapan, lepaskan semua trek.
4. Setelah sumber wajib siap, tunggu **Mulai sesi**. Server memeriksa kembali otorisasi, satu sesi aktif per akun, kuota dan anggaran sebelum menerima kiriman audio. Jika ditolak, hentikan persiapan tanpa memotong kuota.
5. Ikuti UF-10. Wawancara mulai ketika server menerima audio tab dan transkripsi siap. Latihan mulai ketika mikrofon siap dan pertanyaan pertama tampil. Server menetapkan awal sesi sekali, termasuk saat terjadi klik ganda atau pembatalan bersamaan. Kegagalan sebelum awal sesi menjaga kuota tetap utuh.
6. Saat **Akhiri sesi** dikonfirmasi atau batas waktu tercapai, hentikan pengambilan dan penerusan, lepaskan semua trek, kosongkan antrean, dan tolak audio yang terlambat. Hapus audio mentah dan transkrip lengkap saat sesi berakhir meski analisis gagal. Riwayat hanya memuat data analitik yang disetujui.

## Keputusan produk

### Sumber wawancara

| ID | Perilaku yang disetujui |
|---|---|
| AC-D01 | Terima hanya tab browser. Jika pengguna memilih jendela, seluruh layar, atau jenis yang tidak bisa divalidasi sebagai tab, hentikan trek pilihan dan minta pemilihan ulang. |
| AC-D02 | Dukung Google Meet. Periksa jenis sumber dan trek audio, lalu minta pengguna mengonfirmasi tab Meet yang benar. Pemeriksaan teknis ini tidak menjamin identitas situs. |
| AC-D03 | Jika tab tanpa trek audio, blokir awal sesi. Tampilkan **Pilih ulang tab Google Meet dan aktifkan Bagikan audio tab**. |
| AC-D04 | Sediakan **Ganti sumber audio** dalam sesi yang sama. Validasi ulang izin dan sumber sebelum meneruskan audio baru. Cegah data sumber lama masuk kembali. |
| AC-D05 | Tampilkan pengukur level terpisah untuk tab Meet dan mikrofon saat persiapan. Beri label mikrofon nonaktif jika tidak dipilih. |

### Mikrofon kandidat

| ID | Perilaku yang disetujui |
|---|---|
| AC-D06 | Tawarkan perangkat masukan bawaan sistem. Pengguna dapat memilih mikrofon lain. |
| AC-D07 | Ingat pilihan terakhir hanya selama perangkat tersedia dan akses diizinkan. Preferensi perangkat tidak mengaktifkan mikrofon. |
| AC-D08 | Izinkan pergantian mikrofon selama sesi. Lepaskan trek lama dan lanjutkan pada sesi yang sama tanpa kuota baru. |
| AC-D09 | Jika headset terputus, beri peringatan dan minta pengguna memilih pengganti. Cegah perpindahan otomatis ke mikrofon lain tanpa persetujuan. |
| AC-D10 | Sediakan uji level mikrofon lokal. Hentikan trek uji saat selesai. |
| AC-D11 | Minta persetujuan analisis jawaban pada tiap wawancara meski izin browser sudah tersedia. Mematikan mikrofon GoTalk tidak mengubah mikrofon Meet. |

Jika akses dilewati atau ditolak dan menjadi penyebab ketiadaan analisis, tampilkan “Analisis jawaban tidak tersedia karena akses mikrofon tidak diizinkan untuk sesi ini.” Jika sebagian jawaban dapat dianalisis, tampilkan **Analisis sebagian** sesuai UF-11. Bedakan kegagalan layanan dari penolakan izin.

### Gangguan dan pemulihan

| ID | Perilaku yang disetujui |
|---|---|
| AC-D12 | Selama trek sehat, pertahankan **Mendengarkan** ketika pewawancara diam. Keheningan saja tidak menandakan sumber putus. |
| AC-D13 | Beri peringatan ringan jika sinyal suara terdeteksi lemah berkepanjangan. Tetapkan ambang dan durasi melalui uji M0 dengan pembanding hening. |
| AC-D14 | Saat audio Meet hilang, tahan saran baru, beri label **Saran terakhir**, dan tampilkan **Pilih ulang tab Google Meet**. Jangan gunakan mikrofon sebagai pengganti. Lanjutkan dari audio baru setelah sumber valid. |
| AC-D15 | Jika mikrofon latihan terputus, jeda menit aktif. Pulihkan sesi yang sama sebelum lima menit. Saat batas tercapai, tutup otomatis. Tampilkan **Latihan terputus** beserta umpan balik jika data cukup, atau **Analisis tidak tersedia**. |
| AC-D16 | Saat koneksi server putus, hentikan penerusan dan buang antrean. Jangan merekam selama luring. Setelah koneksi dan sesi tervalidasi, kirim hanya audio baru dari sumber yang masih diizinkan. |
| AC-D17 | Jika izin dicabut, hentikan sumber terkait segera. Jelaskan dampaknya dan tawarkan **Atur izin**. Aktifkan kembali hanya setelah izin tersedia dan pengguna memilihnya. |

Server menjadi acuan waktu. Wawancara gratis tetap berjalan hingga batas 30 menit selama gangguan. Pada latihan, gangguan mikrofon dan jaringan yang tumpang tindih dihitung sejak gangguan pertama hingga seluruh syarat pulih. Percobaan pemulihan yang gagal tidak memperpanjang waktu. Pemulihan tidak menggunakan sesi tambahan.

### Privasi dan kendali

| ID | Perilaku yang disetujui |
|---|---|
| AC-D18 | Semua pemeriksaan lokal berjalan tanpa mengirim media ke server GoTalk maupun penyedia AI. |
| AC-D19 | Gunakan klip simulasi untuk diagnosis. Larang isi audio dan transkrip pengguna dalam log, telemetri dan laporan galat. |
| AC-D20 | Buka sumber sementara atas tindakan pengguna saat persiapan. Mulai pengiriman hanya setelah **Mulai sesi** dan validasi awal server berhasil. |
| AC-D21 | **Hentikan audio** langsung memutus semua sumber GoTalk dan penerusan tanpa dialog. Waktu wawancara tetap berjalan. Jelaskan dampak waktu di panel. **Akhiri sesi** tetap memakai konfirmasi tersendiri. |
| AC-D22 | **Aktifkan kembali audio** memeriksa sesi, waktu tersisa, izin dan sumber. Minta pengguna memilih ulang tab bila diperlukan. Jangan membuka sesi baru otomatis. |

### Tab dan jendela

| ID | Perilaku yang disetujui |
|---|---|
| AC-D23 | Tab panel wawancara atau latihan memiliki seluruh trek sesi. Dashboard hanya menjalankan pemeriksaan izin awal yang singkat. |
| AC-D24 | Floating Mode dan Standard Mode mengendalikan sumber yang sama. Keduanya menampilkan status sumber dan kontrol berhenti. Menutup jendela mengambang mengembalikan panel standar tanpa membuka trek kedua. |
| AC-D25 | Menutup Dashboard tidak menghentikan sesi pada tab panel. |
| AC-D26 | Pertahankan audio saat tab berada di latar belakang atau jendela diminimalkan selama browser memungkinkan. Ukur gangguan pada M0 dan tampilkan pemulihan bila aliran berhenti. |
| AC-D27 | Menutup tab sesi menghentikan pengambilan lokal. Server menangani kehilangan koneksi. Setelah muat ulang, periksa sesi aktif, tawarkan pemulihan dan minta izin yang diperlukan. |

## Status sumber dan kontrak antarmodul

Simpan status secara independen untuk setiap sumber. Status sesi tetap mengikuti [Session States](../design/Session-States.md). Satu sumber yang bermasalah tidak otomatis menutup sesi.

| Status | Arti dan tindakan |
|---|---|
| IDLE / REQUESTING_PERMISSION | Belum aktif atau menunggu keputusan pengguna. Sediakan pembatalan. |
| PERMISSION_DENIED | Akses ditolak atau dicabut. Tawarkan pengaturan izin. |
| DEVICE_NOT_FOUND / DEVICE_BUSY | Perangkat hilang atau diketahui sedang dipakai. Tawarkan perangkat lain. Jika penyebab belum pasti, gunakan ERROR. |
| READY | Sumber lolos pemeriksaan lokal. Tunggu tindakan mulai. |
| CAPTURING / LOW_SIGNAL | Pengambilan berlangsung. Tampilkan tujuan pengambilan dan peringatan bila perlu. |
| INTERRUPTED / DISCONNECTED | Aliran terganggu atau sumber terlepas. Tahan pemrosesan terkait dan tampilkan langkah pemulihan. |
| STOPPED / ERROR | Pengambilan dihentikan atau gagal. Lepaskan trek dan tampilkan opsi yang masih berlaku. |

- **Audio Processing** menerima audio per sumber beserta identitas sesi, sumber, dan urutan yang memungkinkan data lama dibuang saat sumber diganti. Kecualikan video dari pemrosesan, transmisi dan penyimpanan. Lepaskan juga trek video pendamping saat berbagi dihentikan.
- **Transport dan transkripsi** membawa dua aliran logis terpisah melalui satu WebSocket sesi. Sesuai ADR-002, keluaran pemrosesan untuk Deepgram Nova-3 Multilingual berupa PCM mentah signed 16-bit little-endian, 16.000 Hz, mono per sumber. PRD-M02 merinci konversi, potongan, batas antrean, deteksi aktivitas suara, derau dan gema.
- **Interview Session** mengelola waktu, pemulihan, kuota, dan akhir sesi di server. Abaikan hasil usang setelah penghentian atau pergantian sumber. Koneksi ulang tidak boleh membatalkan penghentian manual.

## Kriteria penerimaan

Gunakan suara simulasi yang berbeda pada Meet, tab lain, dan mikrofon. Catat versi browser, perangkat, tindakan, perubahan status, waktu dan hasil tanpa menyimpan konten pengguna. Seluruh skenario berikut masih menunggu pengujian.

| ID | Keputusan | Skenario dan hasil yang diharapkan |
|---|---|---|
| AC-T01 | D01–D03, D11 | M0 · Meet tanpa mikrofon menghasilkan saran hanya dari tab yang dipilih. Audio panggilan tetap terdengar. |
| AC-T02 | D05, D11, D14 | M0 · Dua sumber memiliki meter dan aliran terpisah. Verifikasi asal saran dan catat dampak gema pada transkripsi. |
| AC-T03 | D11, D17 | M0 · Tolak atau lewati mikrofon. Wawancara tetap berjalan dan alasan yang tepat muncul pada hasil. Latihan belum bisa mulai. |
| AC-T04 | D01–D03, D20 | M0 · Tanpa konfirmasi, pemilih tidak dibuka. Tolak layar, jendela, tab yang tidak dikonfirmasi dan tab tanpa trek audio. Kuota simulasi tetap utuh. |
| AC-T05 | D04, D14 | M0 · Hentikan berbagi, lalu pilih ulang. Saran lama berlabel, saran baru menunggu audio valid dan sesi tetap sama. |
| AC-T06 | D09, D17 | M0 · Cabut headset atau izin. Tidak ada audio dari perangkat pengganti tanpa persetujuan. Saran Meet tetap aktif bila hanya mikrofon yang hilang. |
| AC-T07 | D06–D08 | M0 · Pilih, ganti, lalu sambungkan ulang mikrofon. Hanya pilihan yang tersedia dan diizinkan digunakan, tanpa duplikasi trek atau kuota. |
| AC-T08 | D26 | M0 · Pindah tab dan minimalkan jendela. Ukur jeda aliran dan pastikan gangguan terlihat serta dapat dipulihkan. |
| AC-T09 | D23–D25 | M0 · Tutup Dashboard lalu Floating Mode. Panel standar tetap mengontrol satu set sumber yang sama. |
| AC-T10 | D19–D22 | M0 · Akhiri sesi normal dan simulasikan analisis gagal. Semua trek dan penerusan berhenti, data sementara dihapus dan log bebas isi percakapan. |
| AC-T11 | D01, D18–D20 | M0 · Periksa payload dan penyimpanan. Video tidak terkirim atau tersimpan. Uji lokal tidak mengirim media. |
| AC-T12 | D16, D27 | M0 · Putuskan koneksi, tutup atau muat ulang panel, lalu pulihkan. Tidak ada rekaman tertunda, pengiriman ulang audio lama atau sesi ganda. |
| AC-T13 | D10–D11, D18 | M0 · Uji kedua pilihan saat login pertama. Trek pemeriksaan dilepas. Izin lama tidak mengaktifkan analisis sesi berikutnya. |
| AC-T14 | D12–D13 | M0 · Bandingkan hening, suara pelan dan trek terputus. Catat ambang yang diuji dan peringatan keliru. Hening tidak memicu pemilihan ulang. |
| AC-T15 | D15–D17 | MVP · Pulihkan mikrofon latihan pada 4 menit 59 detik, lalu uji terpisah tepat pada 5 menit. Verifikasi menit aktif, penutupan otomatis dan kedua kemungkinan hasil. |
| AC-T16 | D20–D22, D27 | MVP · Hentikan audio saat wawancara, lalu hubungkan ulang jaringan. Tidak ada pengambilan otomatis. Waktu terus berjalan. Uji aktivasi manual sebelum dan sesudah batas waktu. |
| AC-T17 | D04, D08, D20 | MVP · Uji kegagalan validasi, transkripsi belum siap, klik ganda dan pembatalan bersamaan. Verifikasi waktu mulai UF-10 dan paling banyak satu pemakaian kuota per sesi yang berhasil dimulai. |

## Acuan

- [PRD Master GoTalk](../product/PRD-Master-GoTalk.md) — MVP-F04, MVP-F05, MVP-F09, PRD-03, PRD-05–07, PRD-11.
- [ADR-002](../architecture/ADR-002-Audio-Architecture.md) — PV-R77–PV-R80 dan bukti M0.
- [User Flow](../design/User-Flow.md) — UF-01, UF-09–UF-11.
- [UX Design Principles](../design/UX-Design-Principles.md) dan [Session States](../design/Session-States.md).
