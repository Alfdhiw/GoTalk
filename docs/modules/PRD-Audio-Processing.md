---
document_id: PRD-M02
title: PRD Audio Processing GoTalk
version: 1.0.0
status: Disetujui
approved_at: 2026-12-16
owner: Pemilik Produk
phase: P03
---

# PRD-M02 — Audio Processing

GoTalk menyiapkan audio untuk transkripsi sambil menjaga keutuhan kata, pemisahan sumber dan ketepatan waktu. Urutan evaluasi adalah akurasi, kestabilan, kecepatan, lalu efisiensi biaya. Batas anggaran tetap berlaku.

## Persetujuan konteks sesi

Pengguna dapat mengaktifkan **Gunakan jawaban saya sebagai konteks saran AI** secara terpisah per sesi saat mikrofon analisis aktif. Pilihan ini awalnya nonaktif. Saat dicabut, keluarkan fakta yang hanya bersumber dari mikrofon beserta turunannya dari konteks saran. Pertanyaan wawancara berasal dari tab Meet. Lihat [PRD-M06](../modules/PRD-Context-Engine.md).

## Batas modul

- [Audio Capture](PRD-Audio-Capture.md) mengelola persetujuan, izin, sumber, dan penghentian. Pemeriksaan lokal tetap di perangkat. Kirim audio hanya setelah tindakan **Mulai sesi** dan validasi awal server.
- Wawancara berizin menggunakan audio tab Meet untuk saran. Mikrofon opsional hanya untuk analisis kandidat yang dipilih pengguna. Latihan bersuara menggunakan mikrofon. Jangan mencampur sumber atau mengganti audio Meet dengan mikrofon.
- Browser menghasilkan PCM mentah signed 16-bit little-endian (linear16), 16.000 Hz, mono per sumber. Kirim aliran logis terpisah melalui satu WebSocket sesi. Server memvalidasi dan meneruskan audio ke Speech-to-Text dengan konfigurasi Deepgram Nova-3 Multilingual sesuai ADR-002.
- Speech-to-Text dan Question Detection menilai kelengkapan pertanyaan. Audio Processing hanya memberi sinyal aktivitas, waktu dan gangguan. Aturan waktu serta kuota mengikuti PRD-M01.

## Keputusan produk

### Konversi dan validasi

| ID | Persyaratan |
|---|---|
| AP-D01 | Browser mengolah audio. Server memeriksa sesi, otorisasi sumber, format yang dinyatakan, ukuran dan urutan sebelum penerusan. Tolak potongan yang tidak valid. |
| AP-D02 | Konversi otomatis masukan 44.100 Hz dan 48.000 Hz ke 16.000 Hz dengan menjaga durasi dan kejelasan ucapan. |
| AP-D03 | Gabungkan kanal stereo dalam satu sumber menjadi mono. Periksa kehilangan suara dan distorsi pada hasil konversi. |
| AP-D04 | Gunakan Web Audio API dengan AudioWorklet sebagai kandidat utama untuk pengujian M0 di Chrome desktop pada Windows. |
| AP-D05 | Saat konversi gagal, hentikan pemrosesan sumber terkait. Tunjukkan sumber yang bermasalah dan tawarkan pemulihan sesuai PRD-M01. |

### Deteksi aktivitas suara (VAD)

| ID | Persyaratan |
|---|---|
| AP-D06 | Pada pengujian awal, jalankan VAD lokal sambil mengirim audio kontinu selama sumber aktif dan diizinkan. Bandingkan dengan pengiriman yang menahan bagian hening sebelum memilih konfigurasi MVP. |
| AP-D07 | Gunakan jeda sebagai salah satu petunjuk. Jeda saja tidak boleh memicu finalisasi pertanyaan atau pembuatan saran. |
| AP-D08 | Atur sensitivitas VAD secara otomatis untuk MVP. |
| AP-D09 | Tetap proses ucapan pelan. Tampilkan peringatan ringan jika suara lemah berkelanjutan. Bedakan keheningan dari kehilangan sumber. |
| AP-D10 | Saat dua orang berbicara bersamaan, pertahankan audio setiap sumber dan penanda waktunya agar urutan percakapan dapat ditinjau. |

### Potongan dan antrean audio

| ID | Persyaratan |
|---|---|
| AP-D11 | Mulai M0 dengan potongan 100 ms. Bandingkan 50, 100 dan 200 ms pada masukan yang sama. |
| AP-D12 | Uji batas awal antrean satu detik per sumber. Saat terlampaui, tandai gangguan, buang antrean tertinggal dan lanjutkan dari audio baru. Tahan saran yang bergantung pada konteks yang hilang. |
| AP-D13 | Beri nomor urut per sumber. Bedakan aliran sebelum dan setelah pergantian sumber agar potongan lama dapat ditolak. |
| AP-D14 | Sertakan waktu pengambilan pada setiap potongan dengan acuan waktu yang sama dalam sesi untuk sinkronisasi dan pengukuran latensi. |
| AP-D15 | Jangan mengirim ulang audio kedaluwarsa di tingkat aplikasi. Abaikan potongan usang yang telanjur tiba di server. |
| AP-D16 | Gunakan memori sementara saja. Kosongkan antrean terkait saat sumber diganti, izin dicabut, koneksi putus, audio dihentikan atau sesi berakhir. Jangan merekam selama luring. |

### Derau, gema dan volume

| ID | Persyaratan |
|---|---|
| AP-D17 | Gunakan pengurangan derau bawaan browser untuk mikrofon bila tersedia. Ukur dampak terhadap ucapan di M0. |
| AP-D18 | Aktifkan pembatalan gema mikrofon bila tersedia. Saat indikasi gema kuat, sarankan headset. Kecualikan ucapan yang pembicaranya meragukan dari penilaian kandidat. |
| AP-D19 | Secara bawaan, jangan terapkan pengurangan derau tambahan pada tab Meet. |
| AP-D20 | Bandingkan kontrol penguatan otomatis mikrofon (AGC) aktif dan nonaktif. Catat konfigurasi yang benar-benar diterapkan. |
| AP-D21 | Rekomendasikan headset sebagai pilihan. Pengguna tetap dapat memakai speaker. |
| AP-D22 | Kelola pengurangan derau dan pembatalan gema secara otomatis pada MVP, tanpa pengaturan manual pengguna. |

### Kinerja, gangguan dan privasi

| ID | Persyaratan |
|---|---|
| AP-D23 | Pada perangkat terbatas, kurangi pemrosesan tambahan yang tidak esensial. Pertahankan format, pemisahan sumber dan pemeriksaan izin. |
| AP-D24 | Tampilkan **Audio mengalami keterlambatan** saat pemrosesan tertinggal. Tahan saran yang kehilangan konteks. Setelah pulih, tunggu masukan baru yang memadai. |
| AP-D25 | Gunakan klip simulasi untuk diagnosis. Jangan menyimpan audio pengguna dalam log, telemetri atau laporan galat. |
| AP-D26 | Catat durasi pemrosesan, ukuran antrean, jumlah potongan yang dibuang, status sumber, latensi dan kode gangguan. Gunakan ID korelasi acak. Kecualikan isi percakapan, saran, profil dan kredensial. |

Jika hanya mikrofon wawancara terganggu, saran dari tab Meet yang sehat tetap berjalan. Saat audio Meet tertinggal, beri label **Saran terakhir** pada hasil sebelumnya. Saat koneksi benar-benar putus, langsung buang antrean tanpa menunggu batas satu detik. Pemulihan mengikuti [status sesi](../design/Session-States.md).

## Parameter pengujian M0

Potongan 100 ms dan batas antrean satu detik per sumber merupakan titik awal pengujian. Tetapkan konfigurasi final dan ambang penerimaan performa berdasarkan bukti M0. Batas antrean mengatur durasi audio yang menunggu. Waktu hingga saran muncul diukur secara terpisah.

| Durasi potongan | Sampel per sumber | Byte PCM per potongan | Potongan per detik |
|---|---:|---:|---:|
| 50 ms | 800 | 1.600 | 20 |
| 100 ms | 1.600 | 3.200 | 10 |
| 200 ms | 3.200 | 6.400 | 5 |

Satu sumber kontinu menghasilkan 32.000 byte/detik atau 256 kbit/detik. Dua sumber menghasilkan 512 kbit/detik. Selama 30 menit, volume PCM masing-masing 57,6 MB dan 115,2 MB untuk satu dan dua sumber. Angka ini mengecualikan metadata, overhead jaringan dan trafik Meet. Verifikasi biaya aktual penyedia secara terpisah.

## Rencana pengujian M0

**Status seluruh skenario — belum diuji.** Gunakan rekaman simulasi berizin, transkrip acuan dan masukan yang sama antarkonfigurasi. Catat perangkat, versi browser, konfigurasi aktual, jumlah sampel, hasil dan penyimpangan. Pisahkan hasil pengukuran dari keputusan konfigurasi akhir.

| ID | Keputusan terkait | Skenario dan bukti yang diperiksa |
|---|---|---|
| AP-T01 | D01–D02, D04–D05 | Konversi 48 kHz dan 44,1 kHz. Periksa format keluaran 16 kHz, durasi dan kejelasan. Simulasikan kegagalan konversi serta potongan tidak valid dan periksa isolasi kegagalan. |
| AP-T02 | D03 | Gunakan stereo dengan ucapan di kanal kiri, kanan dan keduanya. Pastikan keluaran mono mempertahankan ucapan tanpa distorsi yang mengganggu. |
| AP-T03 | D01, D10, D13–D14 | Gunakan dua suara berbeda. Periksa identitas, urutan dan waktu per sumber. Ganti sumber dan pastikan potongan lama ditolak. |
| AP-T04 | D02, D06 | Uji percakapan Indonesia. Catat tingkat kesalahan kata (WER), ketepatan nama dan angka, serta kata yang terpotong. |
| AP-T05 | D06–D07 | Uji campuran Indonesia–Inggris, termasuk istilah teknis dan perpindahan bahasa di tengah kalimat. Bandingkan dengan transkrip acuan. |
| AP-T06 | D17, D19, D22 | Tambahkan suara kipas dan keyboard pada simulasi. Bandingkan mikrofon dengan dan tanpa pengurangan derau. Periksa bahwa tab Meet tidak difilter ulang secara bawaan. |
| AP-T07 | D08–D09, D20 | Bandingkan ucapan pelan dan hening dengan AGC aktif dan nonaktif. Catat kehilangan kata, waktu peringatan dan peringatan keliru. |
| AP-T08 | D06–D07 | Sisipkan jeda dua detik di tengah pertanyaan yang masih berlanjut. Pastikan jeda saja tidak memicu saran dini dan bagian lanjutan tetap diproses. |
| AP-T09 | D10, D14, D18 | Simulasikan pembicaraan bersamaan. Periksa bahwa kedua aliran mempertahankan waktunya dan ucapan meragukan tidak dinilai sebagai jawaban kandidat. |
| AP-T10 | D17–D22 | Bandingkan headset dan speaker. Catat gema, pengulangan transkripsi, pengaturan efektif dan rekomendasi headset saat gema kuat. |
| AP-T11 | D11, D13–D14 | Bandingkan 50, 100 dan 200 ms. Periksa ukuran, urutan, latensi per tahap, beban pemrosesan dan akurasi. |
| AP-T12 | D06–D09 | Bandingkan pengiriman kontinu dengan penyaringan hening menggunakan VAD. Ukur awal dan akhir kata yang hilang, WER, latensi, volume data serta biaya yang dapat diverifikasi. |
| AP-T13 | D12–D16, D24 | Perlambat koneksi hingga antrean melampaui satu detik, lalu uji koneksi putus. Verifikasi peringatan, pembuangan data usang, penahanan saran terkait dan pemulihan dari audio baru. |
| AP-T14 | D04, D11, D23, D26 | Ukur CPU, RAM dan bandwidth untuk satu dan dua sumber pada perangkat terbatas. Periksa format dan pemisahan saat beban meningkat. |
| AP-T15 | D16, D25–D26 | Cabut izin, hentikan audio, putuskan koneksi dan akhiri sesi pada percobaan terpisah. Periksa pembersihan buffer dan pastikan penyimpanan, log serta laporan galat bebas konten sensitif. |

Untuk uji transkripsi, laporkan WER mentah dan WER setelah normalisasi angka. Nilai nama, angka dan istilah teknis secara terpisah. Ukur waktu dari akhir pertanyaan hingga transkrip siap dan hingga saran tampil saat alur penuh tersedia. Jika biaya atau tahap tertentu belum dapat diukur, tandai sebagai belum tersedia.

## Acuan

- [PRD-M01 — Audio Capture](PRD-Audio-Capture.md)
- [ADR-002 — Arsitektur audio](../architecture/ADR-002-Audio-Architecture.md)
- [ADR-003 — Arsitektur AI](../architecture/ADR-003-AI-Architecture.md)
- [ADR-009 — Pengujian dan observabilitas](../architecture/ADR-009-Testing-and-Observability.md)
