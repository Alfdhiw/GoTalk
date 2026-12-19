---
document_id: PRD-M03
title: PRD Speech-to-Text GoTalk
version: 1.0.0
status: Disetujui
approved_at: 2026-12-16
owner: Pemilik Produk
phase: P03
---

# PRD-M03 — Speech-to-Text

GoTalk mengubah audio berizin menjadi teks secara langsung. Pertahankan makna, asal, dan urutan ucapan agar sistem dapat mengenali pertanyaan dan menilai jawaban kandidat secara terpisah. Prioritaskan akurasi, ukur latensi dan biaya, serta patuhi batas anggaran.

## Persetujuan konteks sesi

Pengguna dapat mengaktifkan **Gunakan jawaban saya sebagai konteks saran AI** secara terpisah per sesi saat mikrofon analisis aktif. Pilihan ini awalnya nonaktif. Saat dicabut, keluarkan fakta yang hanya bersumber dari mikrofon beserta turunannya dari konteks saran. Pertanyaan wawancara berasal dari tab Meet. Lihat [PRD-M06](../modules/PRD-Context-Engine.md).

## Cakupan dan kontrak modul

- [Audio Capture](PRD-Audio-Capture.md) mengatur persetujuan, sumber, awal sesi, kuota, waktu dan penghentian. [Audio Processing](PRD-Audio-Processing.md) memasok PCM mentah linear16 signed little-endian, 16.000 Hz, mono per sumber melalui satu WebSocket sesi.
- Pada wawancara berizin, audio tab Meet memasok Question Detection. Audio mikrofon kandidat yang diizinkan memasok analisis jawaban. Latihan bersuara menggunakan mikrofon saja. Jangan menganggap suara dari mikrofon sebagai pertanyaan pewawancara.
- Kaitkan hasil dengan sesi, sumber, aliran aktif, segmen, rentang waktu, status sementara atau final, serta informasi keyakinan bila tersedia. Pertahankan urutan waktu sesi meski koneksi penyedia berganti. Abaikan hasil dari sumber lama atau sesi yang sudah berakhir.
- Question Detection memutuskan apakah pertanyaan sudah lengkap dan layak memicu AI Answer Engine. Translation menangani penerjemahan. AI Usage Manager mengawasi biaya.

## Keputusan produk

### Koneksi dan penggunaan sumber

| ID | Perilaku yang disetujui |
|---|---|
| STT-D01 | Hubungkan browser ke server GoTalk. Hanya server yang memegang kredensial dan membuka koneksi streaming ke Deepgram Nova-3 Multilingual. |
| STT-D02 | Gunakan aliran transkripsi independen per sumber di sisi server. Saat kedua sumber aktif, pisahkan koneksi, hasil, gangguan dan pengukuran penggunaan Meet serta mikrofon. |
| STT-D03 | Buka koneksi penyedia setelah pengguna memilih **Mulai sesi** dan validasi awal berhasil. Dashboard tidak membuka koneksi STT. Awal pemakaian kuota mengikuti UF-10. |
| STT-D04 | Jangan membuka aliran mikrofon wawancara jika analisis ditolak, dilewati atau akses tidak tersedia. Tutup aliran saat pengguna mematikannya. |
| STT-D05 | Pemeriksaan izin dan uji level mikrofon berlangsung lokal tanpa pengiriman audio ke penyedia. |

### Bahasa

| ID | Perilaku yang disetujui |
|---|---|
| STT-D06 | Tawarkan **Otomatis (Indonesia dan Inggris)** sebagai pilihan awal, **Bahasa Indonesia** dan **English**. Pertahankan mode multilingual. Uji preferensi bahasa melalui language_hint dibandingkan dengan tanpa petunjuk. |
| STT-D07 | Bahasa saran secara bawaan mengikuti bahasa pertanyaan. Pengguna dapat memilih Indonesia atau Inggris secara terpisah dari bahasa wawancara dan antarmuka. |
| STT-D08 | Tangani pergantian bahasa di tengah kalimat dalam aliran yang sama tanpa memulai ulang sesi. |
| STT-D09 | Pertahankan nama produk dan istilah teknis dalam bahasa aslinya. |
| STT-D10 | Jika bahasa di luar cakupan GoTalk dapat diidentifikasi, tampilkan peringatan. Tahan saran ketika makna tidak dapat dipercaya. |

### Transkrip dan tampilan

| ID | Perilaku yang disetujui |
|---|---|
| STT-D11 | Gunakan hasil sementara untuk mengenali kata kunci, memperkirakan kategori dan menyiapkan konteks profil. Perbarui konteks ketika teks berubah. Mulai pembuatan jawaban oleh LLM hanya setelah Question Detection menerima pertanyaan yang cukup lengkap. |
| STT-D12 | Tampilkan ringkasan pertanyaan final di atas saran, termasuk di Floating Mode. Sediakan bagian yang dapat dibuka untuk teks lengkap pertanyaan tersebut. Simpan teks sementara untuk pemrosesan internal. Jangan tampilkan seluruh percakapan secara otomatis. |
| STT-D13 | Ganti revisi sementara untuk segmen yang sama. Ketika segmen final diterima, hapus versi sementara terkait. |
| STT-D14 | Gabungkan segmen final yang berurutan berdasarkan waktu dan kesinambungan konteks dari aliran yang sama. Hindari menggabungkan bagian yang terpisah oleh kehilangan audio tanpa validasi kelengkapan. |
| STT-D15 | Cegah duplikasi berdasarkan identitas aliran, rentang waktu dan segmen. Pertahankan ucapan identik yang benar-benar diulang pada waktu berbeda. |

### Jeda dan pertanyaan lanjutan

| ID | Perilaku yang disetujui |
|---|---|
| STT-D16 | Uji endpointing mulai dari 800 ms. Bandingkan 300, 500, 800, 1.000 dan 1.500 ms dengan masukan yang sama. |
| STT-D17 | Jika kalimat masih menggantung, tahan jawaban meskipun jeda telah melewati batas endpointing. Tunggu bagian lanjutan yang relevan. |
| STT-D18 | Teruskan pertanyaan lanjutan bersama konteks pertanyaan sebelumnya ke Question Detection. Hindari jawaban identik dan pertimbangkan tambahan informasi yang relevan. |

Gunakan `is_final=true` untuk menetapkan teks segmen. Gunakan `speech_final=true` sebagai petunjuk jeda. Kumpulkan seluruh segmen final terkait. Satu penanda jeda tidak cukup untuk menyimpulkan bahwa pertanyaan selesai.

### Ketepatan dan koreksi

| ID | Perilaku yang disetujui |
|---|---|
| STT-D19 | Gunakan kamus umum dan istilah relevan dari posisi, CV, deskripsi lowongan dan keahlian terkonfirmasi. Uji kompatibilitas sebelum memberikan istilah kepada penyedia. Batasi data pada istilah yang dibutuhkan. Jangan kirim seluruh CV. |
| STT-D20 | Koreksi hanya jika kamus dan konteks memberi bukti kuat. Pertahankan teks asli dalam memori selama diperlukan untuk memeriksa koreksi. Hindari mengubah makna berdasarkan dugaan. |
| STT-D21 | Pertahankan angka, satuan, nominal dan tahun yang terbaca jelas. Jangan menebak dari profil. Tandai nilai meragukan dan hindari saran spesifik yang bergantung padanya. |
| STT-D22 | Gunakan nilai keyakinan bersama kejelasan kata penting dan kelengkapan konteks. Kalibrasi ambang pada M0. Jika skor tidak tersedia, jangan menganggap hasil otomatis benar. |
| STT-D23 | Tunda koreksi manual dan pembuatan ulang jawaban pada MVP. |

| Rentang uji keyakinan | Tindakan awal |
|---|---|
| ≥ 0,90 | Lanjutkan jika konteks lengkap dan kata penting jelas. |
| ≥ 0,70 dan < 0,90 | Periksa kata penting dan konteks terlebih dahulu. |
| < 0,70 | Tahan saran bila makna masih meragukan. |

Skor model tidak menyatakan persentase akurasi yang sudah terukur. Periksa kesalahan yang mengubah makna pada semua rentang.

### Gangguan dan pemulihan

| ID | Perilaku yang disetujui |
|---|---|
| STT-D24 | Untuk gangguan sementara, uji tiga percobaan otomatis dengan jeda berturut-turut 1, 2 dan 4 detik. Setelah gagal, tampilkan gangguan dan **Coba lagi**. Hindari percobaan otomatis pada kegagalan autentikasi atau anggaran habis. Batalkan pemulihan saat sumber dinonaktifkan atau sesi berakhir. |
| STT-D25 | Jika transkripsi mikrofon wawancara gagal, tetap tampilkan saran dari Meet yang sehat. Jelaskan keterbatasan analisis sesuai PRD-M01. |
| STT-D26 | Jika transkripsi Meet gagal, tahan saran baru dan tandai hasil sebelumnya sebagai **Saran terakhir**. |
| STT-D27 | Setelah pulih, validasi sesi dan sumber. Gunakan audio terbaru, abaikan hasil lama dan cegah koneksi ganda. Jangan mengirim rekaman susulan. |
| STT-D28 | Jika gangguan berlanjut, tampilkan status layanan terganggu. Tunda perpindahan otomatis ke penyedia lain. |

### Performa, privasi dan biaya

| ID | Perilaku yang disetujui |
|---|---|
| STT-D29 | Ukur empat sasaran waktu di bawah. Laporkan median, P95 dan jumlah sampel per skenario. Tetapkan ambang kelulusan akhir setelah evaluasi M0. |
| STT-D30 | Gunakan status yang mudah dipahami di panel. Pisahkan gangguan audio, transkripsi dan pembuatan saran. Hindari kode teknis penyedia pada antarmuka. |
| STT-D31 | Ganti transkrip sementara saat diperbarui. Gunakan transkrip final hanya dalam konteks sementara sesi. Hentikan penerusan dan hapus audio mentah serta transkrip lengkap saat sesi berakhir, termasuk jika analisis gagal. Riwayat hanya berisi analitik yang disetujui. Kecualikan konten percakapan dari log dan laporan galat. Verifikasi retensi serta penggunaan data penyedia sebelum pilot nyata. |
| STT-D32 | Catat durasi penggunaan per aliran dan biaya aktual per sesi. Tutup aliran yang tidak digunakan dan seluruh koneksi saat sesi berakhir. Cegah penggunaan ganda setelah pemulihan. Terapkan batas anggaran melalui AI Usage Manager. |

| Pengukuran | Titik awal | Sasaran awal M0 |
|---|---|---:|
| Transkrip sementara pertama | Awal ucapan | ≤ 800 ms |
| Transkrip siap untuk deteksi pertanyaan | Akhir pertanyaan | ≤ 1,5 detik |
| Saran pertama terlihat | Akhir pertanyaan | ≤ 3 detik |
| Saran lengkap terlihat | Akhir pertanyaan | ≤ 5 detik |

Gunakan waktu ucapan dari klip acuan untuk menyertakan waktu tunggu jeda dalam pengukuran. Dua sasaran terakhir mengukur alur penuh. Jika modul hilir belum tersedia, laporkan metrik terkait sebagai belum terukur.

| Kondisi | Teks panel |
|---|---|
| Menunggu ucapan | Mendengarkan |
| Mengolah suara | Memproses percakapan |
| Pertanyaan siap | Menyiapkan saran |
| Makna tidak jelas | Pertanyaan belum terdengar jelas |
| Hasil tertinggal | Transkripsi mengalami keterlambatan |
| Pemulihan berlangsung | Menghubungkan kembali |
| Layanan gagal | Layanan transkripsi terganggu |

## Skenario pengujian M0

**Seluruh 22 skenario menunggu pengujian.** Gunakan simulasi berizin dan transkrip acuan yang sama untuk setiap perbandingan. Catat konfigurasi, jumlah sampel, WER mentah dan WER setelah normalisasi angka. Nilai nama, angka dan istilah teknis secara terpisah. Bedakan biaya terukur dari estimasi. Hasil tiga klip ADR-003 menjadi pembanding awal.

| ID | Keputusan | Skenario dan bukti yang diperiksa |
|---|---|---|
| STT-T01 | D01, D03, D04, D05, D06 | Uji bahasa Indonesia sejak Dashboard hingga sesi aktif. Pastikan uji lokal dan Dashboard tidak membuka STT, lalu ukur WER Meet tanpa mikrofon. |
| STT-T02 | D06, D07 | Uji pertanyaan Inggris dengan bahasa saran otomatis dan Indonesia. Periksa transkrip asli dan pilihan bahasa yang diteruskan. |
| STT-T03 | D06, D07, D08, D09, D10 | Uji campuran Indonesia–Inggris. Periksa makna, istilah dan perilaku saat menyisipkan bahasa di luar cakupan yang dapat dikenali. |
| STT-T04 | D08, D09 | Beralih bahasa dalam satu kalimat. Periksa kesinambungan segmen, istilah dan sesi. |
| STT-T05 | D22, D30 | Tambahkan gangguan ringan. Bandingkan WER dan peringatan dengan audio bersih. |
| STT-T06 | D19, D20 | Gunakan nama orang dan perusahaan simulasi. Hitung nama tepat, terlewat dan salah dikoreksi. |
| STT-T07 | D09, D19, D20 | Uji istilah seperti GitHub Actions dan PostgreSQL. Bandingkan teks asli dengan hasil koreksi. |
| STT-T08 | D21, D22 | Uji gaji, tahun, persentase dan angka serupa. Pastikan angka meragukan tidak diganti berdasarkan profil. |
| STT-T09 | D11, D16, D17 | Sisipkan jeda dua detik di tengah kalimat menggantung. Pastikan saran tidak muncul sebelum pertanyaan lengkap. |
| STT-T10 | D12, D14 | Pecah pertanyaan panjang menjadi beberapa segmen final. Periksa urutan, ringkasan dan teks lengkap yang dapat dibuka. |
| STT-T11 | D15, D18 | Tambahkan pertanyaan lanjutan. Periksa konteks, pertanyaan baru dan pencegahan jawaban ganda. |
| STT-T12 | D02, D04 | Jalankan dua suara bersamaan, lalu matikan mikrofon. Pastikan sumber terpisah dan hanya aliran Meet yang tetap aktif. |
| STT-T13 | D11, D12, D13 | Revisi teks sementara sebelum final. Pastikan revisi menggantikan teks lama tanpa memicu LLM atau tampil sebagai pertanyaan final. |
| STT-T14 | D15 | Kirim ulang segmen yang sama, lalu ulangi ucapan pada waktu lain. Hanya duplikat teknis yang dibuang. |
| STT-T15 | D21, D22, D23, D30 | Uji skor rendah, batas 0,70 dan 0,90 serta skor yang hilang. Periksa penahanan saran, peringatan dan ketiadaan fitur koreksi manual. |
| STT-T16 | D16, D17, D29 | Bandingkan lima durasi endpointing. Catat pertanyaan terpotong, saran prematur dan latensi. |
| STT-T17 | D06, D07, D08 | Bandingkan klip yang sama dengan dan tanpa petunjuk bahasa. Ukur WER dan kesalahan perpindahan bahasa. |
| STT-T18 | D19, D20 | Bandingkan dengan dan tanpa kamus. Ukur perbaikan dan koreksi keliru. Periksa bahwa CV lengkap tidak terkirim. |
| STT-T19 | D24, D27, D28 | Putuskan lalu pulihkan koneksi. Uji kegagalan berkepanjangan, autentikasi dan batas biaya. Periksa jeda percobaan, tombol pemulihan serta penolakan hasil lama. |
| STT-T20 | D02, D25, D26, D30 | Gagalkan tiap aliran secara terpisah. Periksa saran, label hasil lama, status dan dampak pada analisis kandidat. |
| STT-T21 | D01, D29, D32 | Ukur empat waktu, penggunaan dan biaya satu serta dua aliran. Periksa kredensial hanya ada di server, koneksi tidak ganda dan batas anggaran dipatuhi. |
| STT-T22 | D12, D27, D31, D32 | Akhiri sesi normal dan simulasikan analisis gagal. Pastikan semua aliran tertutup, data sementara dihapus, transkrip tidak tersedia di riwayat dan log bebas isi percakapan. |

## Acuan

- [PRD Master](../product/PRD-Master-GoTalk.md) dan [UX Design Principles](../design/UX-Design-Principles.md)
- [ADR-002 — Audio](../architecture/ADR-002-Audio-Architecture.md) dan [ADR-003 — AI](../architecture/ADR-003-AI-Architecture.md)
- [ADR-005 — Keamanan dan privasi](../architecture/ADR-005-Security-Privacy.md) dan [ADR-009 — Pengujian](../architecture/ADR-009-Testing-and-Observability.md)
- [Deepgram — Bahasa dan model](https://developers.deepgram.com/docs/models-languages-overview) dan [hasil sementara dan jeda](https://developers.deepgram.com/docs/understand-endpointing-interim-results)
