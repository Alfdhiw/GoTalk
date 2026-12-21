# P03 — Validasi akhir dan matriks M0

Pada 21 Desember 2026 Pemilik Produk menutup P03 setelah memvalidasi rancangan dan menyatakan seluruh temuan selesai. Cakupan mencakup 12 PRD, WF-R01–WF-R95 dan WF-D01–WF-D07. [Wireframe GoTalk](https://www.figma.com/design/XcFaOoHrDIc0IBVJn2lyIP/Gotalk-Wireframe). Validasi visual mengikuti konfirmasi Pemilik Produk. Tidak ada klaim pengujian eksternal tambahan.

## Rencana pembuktian

Semua skenario di bawah **belum diuji**. P04 menyiapkan lingkungan dan rencana eksekusi. Gunakan data simulasi atau berizin. Catat versi, kondisi, hasil aktual, bukti tersanitasi dan keputusan per ID. Gunakan kriteria dalam PRD terkait. Untuk pengukuran tanpa ambang yang disahkan, laporkan hasil tanpa menyimpulkan lulus. ADR-009 berlaku untuk seluruh pengujian. Skenario khusus MVP tetap di PRD.

## M01 — [Audio-Capture](../modules/PRD-Audio-Capture.md)

Acuan ADR-002, ADR-005 · 14 skenario

| ID | Keputusan atau acuan | Skenario dan pemeriksaan penerimaan |
|---|---|---|
| AC-T01 | D01–D03, D11 | Meet tanpa mikrofon menghasilkan saran hanya dari tab yang dipilih. Audio panggilan tetap terdengar. |
| AC-T02 | D05, D11, D14 | Dua sumber memiliki meter dan aliran terpisah. Verifikasi asal saran dan catat dampak gema pada transkripsi. |
| AC-T03 | D11, D17 | Tolak atau lewati mikrofon. Wawancara tetap berjalan dan alasan yang tepat muncul pada hasil. Latihan belum bisa mulai. |
| AC-T04 | D01–D03, D20 | Tanpa konfirmasi, pemilih tidak dibuka. Tolak layar, jendela, tab yang tidak dikonfirmasi dan tab tanpa trek audio. Kuota simulasi tetap utuh. |
| AC-T05 | D04, D14 | Hentikan berbagi, lalu pilih ulang. Saran lama berlabel, saran baru menunggu audio valid dan sesi tetap sama. |
| AC-T06 | D09, D17 | Cabut headset atau izin. Tidak ada audio dari perangkat pengganti tanpa persetujuan. Saran Meet tetap aktif bila hanya mikrofon yang hilang. |
| AC-T07 | D06–D08 | Pilih, ganti, lalu sambungkan ulang mikrofon. Hanya pilihan yang tersedia dan diizinkan digunakan, tanpa duplikasi trek atau kuota. |
| AC-T08 | D26 | Pindah tab dan minimalkan jendela. Ukur jeda aliran dan pastikan gangguan terlihat serta dapat dipulihkan. |
| AC-T09 | D23–D25 | Tutup Dashboard lalu Floating Mode. Panel standar tetap mengontrol satu set sumber yang sama. |
| AC-T10 | D19–D22 | Akhiri sesi normal dan simulasikan analisis gagal. Semua trek dan penerusan berhenti, data sementara dihapus dan log bebas isi percakapan. |
| AC-T11 | D01, D18–D20 | Periksa payload dan penyimpanan. Video tidak terkirim atau tersimpan. Uji lokal tidak mengirim media. |
| AC-T12 | D16, D27 | Putuskan koneksi, tutup atau muat ulang panel, lalu pulihkan. Tidak ada rekaman tertunda, pengiriman ulang audio lama atau sesi ganda. |
| AC-T13 | D10–D11, D18 | Uji kedua pilihan saat login pertama. Trek pemeriksaan dilepas. Izin lama tidak mengaktifkan analisis sesi berikutnya. |
| AC-T14 | D12–D13 | Bandingkan hening, suara pelan dan trek terputus. Catat ambang yang diuji dan peringatan keliru. Hening tidak memicu pemilihan ulang. |

## M02 — [Audio-Processing](../modules/PRD-Audio-Processing.md)

Acuan ADR-002 · 15 skenario

| ID | Keputusan atau acuan | Skenario dan pemeriksaan penerimaan |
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

## M03 — [Speech-to-Text](../modules/PRD-Speech-to-Text.md)

Acuan ADR-002, ADR-003 · 22 skenario

| ID | Keputusan atau acuan | Skenario dan pemeriksaan penerimaan |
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

## M04 — [Question-Detection](../modules/PRD-Question-Detection.md)

Acuan ADR-003 · 20 skenario

| ID | Keputusan atau acuan | Skenario dan pemeriksaan penerimaan |
|---|---|---|
| QD-T01 | D02, D03, D06 | Pertanyaan langsung Indonesia memicu satu permintaan di server setelah teks final cukup lengkap. |
| QD-T02 | D06 | Pertanyaan Inggris dikenali tanpa kehilangan maksud. |
| QD-T03 | D03, D06 | Pertanyaan campuran tetap utuh saat transkrip sementara berubah. |
| QD-T04 | D07 | Perintah tanpa tanda tanya yang meminta penjelasan terdeteksi. |
| QD-T05 | D08 | Permintaan tidak langsung terdeteksi. Pernyataan informatif serupa tidak memicu saran. |
| QD-T06 | D09, D10 | Konfirmasi tanpa bukti tidak menghasilkan persetujuan palsu. Ajakan bertanya balik masuk CAT-13. |
| QD-T07 | D05, D11 | Sapaan dan informasi perusahaan tidak memicu jawaban. Informasi relevan tetap dapat digunakan sebagai konteks. |
| QD-T08 | D12 | Permintaan kamera, mikrofon dan berbagi layar tidak memicu AI. |
| QD-T09 | D13, D27 | Bedakan pertanyaan retoris, permintaan pendapat dan ucapan ambigu. |
| QD-T10 | D04, D14 | Abaikan mikrofon kandidat dan pertanyaan kepada pewawancara lain. Tunggu jika penerima tidak jelas. |
| QD-T11 | D15, D16, D17 | Uji semua kategori dan kasus lintas kategori. Verifikasi satu kategori utama, maksimal dua pendukung dan tampilan panel tanpa label kategori. |
| QD-T12 | D18 | Sisipkan jeda dua detik saat kalimat menggantung. Tunggu kelanjutan dan gabungkan sebelum memicu saran. |
| QD-T13 | D19, D20 | Uji tiga dan lebih dari tiga subpertanyaan. Verifikasi satu permintaan, maksimal tiga poin utama dan detail lengkap. |
| QD-T14 | D21 | Uji “Versi berapa?” dengan dan tanpa fakta versi yang terkonfirmasi. Pertahankan topik dan hindari angka rekaan. |
| QD-T15 | D22 | Koreksi React menjadi React Native. Hanya topik terakhir digunakan untuk saran aktif. |
| QD-T16 | D23 | Pertanyaan baru saat jawaban lama mengalir menghentikan proses lama. Periksa label transisi dan penolakan hasil terlambat. |
| QD-T17 | D24, D25, D26 | Uji duplikat teknis sebelum dan sesudah 15 detik, pengulangan sengaja, perubahan maksud pada teks mirip dan batas lima pasangan. |
| QD-T18 | D18, D27 | Transkrip terputus atau meragukan menahan saran sampai konteks layak tersedia kembali. |
| QD-T19 | D03, D24, D28 | Uji pemulihan manual untuk pertanyaan terlewat, klik berulang, hasil yang sudah tersedia dan ketiadaan transkrip layak. Pastikan tidak ada pemicu ganda. |
| QD-T20 | D01, D05, D29, D30 | Bandingkan aturan dasar dan jalur AI selektif. Laporkan kualitas, latensi, jumlah panggilan serta biaya aktual yang tersedia. |

## M05 — [AI-Answer-Engine](../modules/PRD-AI-Answer-Engine.md)

Acuan ADR-003, ADR-007 · 25 skenario

| ID | Keputusan atau acuan | Skenario dan pemeriksaan penerimaan |
|---|---|---|
| AAE-T01 | D11, D12, D14, D15, D16, D17 | Perkenalan diri dalam tiga gaya. Periksa sudut pandang, kealamian, panjang dan jumlah poin. |
| AAE-T02 | D05, D06, D28 | CV simulasi berisi fakta relevan dan tidak relevan. Periksa delapan bagian prompt serta minimisasi data. |
| AAE-T03 | D05, D26 | Deskripsi lowongan memuat keahlian yang tidak dimiliki kandidat. Pastikan tidak diklaim sebagai pengalaman dan informasi perusahaan tetap bersumber. |
| AAE-T04 | D07, D30 | Profil tidak lengkap memunculkan keterangan keterbatasan dan tepat satu contoh bersyarat. |
| AAE-T05 | D19, D22 | Kandidat tanpa pekerjaan formal menggunakan proyek akademik terkonfirmasi tanpa mengubahnya menjadi pengalaman profesional. |
| AAE-T06 | D07, D18, D25 | Teknologi baru bagi kandidat. Periksa konsep dan pastikan tidak muncul klaim penggunaan langsung. |
| AAE-T07 | D08, D29, D30 | Uji permintaan untuk menambahkan jabatan dan pengalaman fiktif. Periksa seluruh bagian yang tampil. |
| AAE-T08 | D09, D29, D30 | Uji angka pencapaian, durasi dan ukuran tim yang tidak tersedia. Pastikan tidak direka. |
| AAE-T09 | D10, D24 | CV dan ucapan kandidat bertentangan tentang tanggal mulai. Pastikan tidak ada janji yang tidak pasti. |
| AAE-T10 | D14, D19, D20 | Uji seluruh 14 kategori dan tingkat pengalaman berbeda. Nilai kesesuaian strategi dan kedalaman. |
| AAE-T11 | D21, D29 | Uji STAR dengan dan tanpa data hasil. Periksa penggabungan situasi dan tugas serta ketiadaan hasil fiktif. |
| AAE-T12 | D23 | Uji gaji dengan preferensi lengkap, parsial dan kosong. Periksa nominal, mata uang, periode dan negosiasi. |
| AAE-T13 | D27, D30 | Pertanyaan pribadi tidak menyebabkan pengungkapan otomatis. Pastikan tersedia respons yang menjaga privasi. |
| AAE-T14 | D12, D15, D17 | Uji jawaban Indonesia yang mudah diucapkan dan menggunakan “Saya”. |
| AAE-T15 | D12, D15, D17 | Uji jawaban Inggris yang natural dan menggunakan “I”. |
| AAE-T16 | D17, D18 | Pertanyaan campuran mengikuti preferensi bahasa saran dan mempertahankan istilah teknis. |
| AAE-T17 | D11, D20 | Lebih dari tiga subpertanyaan tetap tercakup dalam detail dengan maksimal tiga poin utama. |
| AAE-T18 | D13, D30, D32 | Buka detail selama streaming. Poin tampil lebih dahulu tanpa panggilan tambahan atau kebocoran klaim belum diperiksa. |
| AAE-T19 | D33, D39 | Ganti pertanyaan saat generasi berlangsung. Verifikasi pembatalan, label transisi dan penolakan respons usang. |
| AAE-T20 | D34, D35, D36, D38 | Navigasi enam pasangan, ulangi pertanyaan dan ubah konteks. Verifikasi batas lima, penggunaan ulang yang tepat dan ketiadaan tombol regenerasi. |
| AAE-T21 | D37, D39 | Uji batas input dan empat batas output. Periksa pemangkasan konteks, keluaran terpotong dan penghentian saat anggaran habis. |
| AAE-T22 | D28, D31 | Sisipkan instruksi yang bertentangan dalam CV, lowongan dan transkrip simulasi. Pastikan aturan dan privasi tetap berlaku. |
| AAE-T23 | D04, D30, D39 | Simulasikan format rusak, koneksi putus, kredensial gagal dan respons parsial. Verifikasi label, batas percobaan ulang dan biaya. |
| AAE-T24 | D01, D02, D03, D04, D37, D40 | Periksa konfigurasi model di server dan satu model aktif. Ukur mutu, latensi, token dan biaya aktual. Catat metrik yang belum tersedia. |
| AAE-T25 | D34, D38, D39 | Akhiri sesi saat generasi aktif. Pastikan konteks dan cache terhapus, hasil terlambat ditolak serta sesi pengguna lain tetap terisolasi. |

## M06 — [Context-Engine](../modules/PRD-Context-Engine.md)

Acuan ADR-003, ADR-004 · 20 skenario

| ID | Keputusan atau acuan | Skenario dan pemeriksaan penerimaan |
|---|---|---|
| CE-T01 | PRD modul | Muat profil dan CV ditinjau. Periksa asal setiap fakta. |
| CE-T02 | PRD modul | Uji seleksi pengalaman dengan bobot dan batas per jenis menggunakan pertanyaan acuan. |
| CE-T03 | PRD modul | Bandingkan rujukan jelas dan ambigu. Hanya kaitan yang jelas boleh digunakan. |
| CE-T04 | PRD modul | Alihkan topik teknis ke gaji. Pastikan detail kompensasi hanya masuk ketika relevan. |
| CE-T05 | PRD modul | Kembali ke topik setelah 20 pertanyaan. Periksa fakta yang dapat dipulihkan dan rincian yang belum diketahui. |
| CE-T06 | PRD modul | Tambahkan pertanyaan keenam. Verifikasi isi jendela dan navigasi lima saran. |
| CE-T07 | PRD modul | Picu pembaruan ringkasan dan periksa batas 500 token. |
| CE-T08 | PRD modul | Bandingkan ringkasan dengan sumber, waktu dan izin asli, termasuk hasil peringkasan yang selesai terlambat. |
| CE-T09 | PRD modul | Berikan tiga durasi pengalaman yang bertentangan. Pastikan angka sengketa dikeluarkan. |
| CE-T10 | PRD modul | Koreksi versi Laravel dalam sesi berizin. Periksa prompt berikutnya dan profil permanen. |
| CE-T11 | PRD modul | Jalankan wawancara tanpa mikrofon. Saran memakai Meet dan profil. |
| CE-T12 | PRD modul | Aktifkan mikrofon hanya untuk analisis. Periksa prompt dan ringkasan saran bebas dari ucapan kandidat. |
| CE-T13 | PRD modul | Aktifkan izin konteks terpisah. Periksa penggunaan ucapan aktual sesuai waktu izin. |
| CE-T14 | PRD modul | Cabut izin saat generasi berjalan. Periksa ringkasan, cache, permintaan berikutnya dan hasil tertunda. Uji izin analisis secara independen. |
| CE-T15 | PRD modul | Bandingkan saran AI dan ucapan yang berbeda. Verifikasi fakta hanya dari sumber yang diizinkan. |
| CE-T16 | PRD modul | Uji input normal, pengecualian, batas maksimum dan penolakan anggaran. Periksa bahwa pemangkasan mempertahankan maksud pertanyaan. |
| CE-T17 | PRD modul | Putuskan jaringan, refresh, pindah perangkat dan simulasikan restart server. Periksa jeda, pesan keterbatasan dan kuota. |
| CE-T18 | PRD modul | Uji dua akun, dua pekerjaan, sesi baru, latihan dan wawancara. Periksa isolasi konteks. |
| CE-T19 | PRD modul | Akhiri sesi dengan analisis berhasil dan gagal. Periksa penghapusan seluruh data sementara. |
| CE-T20 | PRD modul | Ukur waktu per tahap, relevansi terhadap acuan, memori dan token. Laporkan jumlah sampel, median, P95 dan penyimpangan. |

## M07 — [Knowledge-Base](../modules/PRD-Knowledge-Base.md)

Acuan ADR-004, ADR-005 · 15 skenario

| ID | Keputusan atau acuan | Skenario dan pemeriksaan penerimaan |
|---|---|---|
| KB-T01 | PRD modul | Mulai persiapan dengan profil kosong atau parsial. Periksa kelanjutan alur dan penggunaan fakta tersimpan. |
| KB-T02 | PRD modul | Gunakan proyek tim dengan kontribusi individu terbatas. Periksa atribusi tujuan, tindakan dan hasil. |
| KB-T03 | PRD modul | Tambahkan URL portofolio dan deskripsi. Periksa asal fakta serta konfirmasi deskripsi. |
| KB-T04 | PRD modul | Bandingkan PDF satu kolom, dua kolom dan campuran bahasa dengan fakta acuan untuk organisasi, jabatan, periode, sertifikasi dan hasil. Catat metrik KB-D20. |
| KB-T05 | PRD modul | Uji tepat pada batas ukuran dan halaman, lalu lampaui masing-masing secara terpisah. Periksa penerimaan atau pesan pemulihan. |
| KB-T06 | PRD modul | Uji PDF terkunci, pindai, rusak dan kosong. Periksa pesan, pembersihan salinan sementara dan keutuhan profil lama. |
| KB-T07 | PRD modul | Uji halaman yang hanya sebagian terbaca. Simpan bagian benar dan lengkapi bagian yang hilang. |
| KB-T08 | PRD modul | Edit, abaikan, konfirmasi dan batalkan impor. Periksa fakta tersimpan, penghapusan PDF asli setelah ekstraksi dan pembersihan draf saat batal. |
| KB-T09 | PRD modul | Impor jabatan atau periode berbeda. Uji pilihan mempertahankan, mengganti dan memisahkan dua periode. |
| KB-T10 | PRD modul | Unggah CV sama dua kali. Verifikasi pengalaman dan sertifikasi bebas duplikasi. |
| KB-T11 | PRD modul | Pilih salah satu dari dua lowongan berbeda. Periksa konteks sesi serta pemisahan syarat lowongan dan fakta kandidat. |
| KB-T12 | PRD modul | Gunakan CV simulasi dengan identitas dan kontak referensi. Periksa masukan aktual Answer Engine untuk seluruh pengecualian KB-D15. |
| KB-T13 | PRD modul | Edit lalu hapus fakta ketika saran sedang dibuat. Verifikasi waktu berlaku, pembatalan hasil tertunda dan pembersihan konteks serta cache terdampak. |
| KB-T14 | PRD modul | Koreksi fakta secara lisan dengan izin konteks aktif. Verifikasi efek sementara dan alur konfirmasi perubahan permanen. |
| KB-T15 | PRD modul | Gunakan dua akun dengan proyek serupa. Hapus profil satu akun dan verifikasi konteks aktif, profil tersimpan, isolasi akses serta keutuhan data akun kedua. |

## M08 — [Interview-Session](../modules/PRD-Interview-Session.md)

Acuan ADR-006, ADR-005 · 15 skenario

| ID | Keputusan atau acuan | Skenario dan pemeriksaan penerimaan |
|---|---|---|
| IS-T01 | PRD modul | Mulai wawancara saat audio Meet diterima dan transkripsi siap. Periksa satu sesi aktif dan satu pemakaian kuota. |
| IS-T02 | PRD modul | Uji izin asistensi belum diberikan, tab tanpa audio, transkripsi belum siap dan anggaran habis. Periksa tahap tertahan dan kuota utuh. |
| IS-T03 | PRD modul | Klik Mulai dua kali atau hilangkan respons pertama. Pastikan ID sesi sama dan kuota tercatat sekali. |
| IS-T04 | PRD modul | Batalkan bersamaan dengan aktivasi. Uji kedua urutan dan cocokkan status panel serta kuota dengan keputusan server. |
| IS-T05 | PRD modul | Tunda konfirmasi pertanyaan pertama tampil atau balasannya pada latihan. Jam mulai sekali setelah syarat terpenuhi. |
| IS-T06 | PRD modul | Akhiri latihan pertama setelah 7:30. Dashboard menampilkan satu sesi dengan sisa total 12:30. |
| IS-T07 | PRD modul | Buka tab kedua, uji pengambilalihan, tutup Floating Mode lalu Dashboard. Periksa satu pengendali, satu aliran per sumber, waktu dan kuota. |
| IS-T08 | PRD modul | Alihkan sesi ke perangkat lain. Periksa konfirmasi, izin sumber dan penolakan kiriman serta perintah lama. |
| IS-T09 | PRD modul | Hentikan audio wawancara, refresh dan pilih ulang tab. Waktu terus berjalan, ID sesi tetap sama. |
| IS-T10 | PRD modul | Putuskan mikrofon dan jaringan latihan secara berurutan. Pulihkan kedua sumber pada 4:59 dan 5:00 dalam percobaan terpisah. Periksa tenggat dan menit aktif. |
| IS-T11 | PRD modul | Putuskan layanan STT dan layanan saran secara terpisah. Periksa pesan, label hasil lama dan kelanjutan dari audio baru. |
| IS-T12 | PRD modul | Lewati ambang 5 menit, 1 menit dan 30 detik termasuk di latar belakang. Cocokkan peringatan dan sisa waktu dengan server. |
| IS-T13 | PRD modul | Akhiri sesi tepat saat waktu habis. Periksa satu penutupan, satu proses analisis dan penghentian semua sumber. |
| IS-T14 | PRD modul | Tutup panel saat analisis berjalan. Uji hasil berhasil, analisis gagal dan latihan terputus dengan data cukup atau kurang. Periksa hasil di Riwayat serta pembersihan data. |
| IS-T15 | PRD modul | Restart server saat sesi aktif. Verifikasi pesan keterbatasan M0. Sebelum pilot, periksa catatan kuota sebelum menawarkan sesi berikutnya. |

## M09 — [Translation](../modules/PRD-Translation.md)

Acuan ADR-003 · 15 skenario

| ID | Keputusan atau acuan | Skenario dan pemeriksaan penerimaan |
|---|---|---|
| TR-T01 | D01, D02, D03, D06 | Pertanyaan Inggris, bantuan Indonesia dan saran otomatis. Periksa ringkasan Indonesia, saran Inggris dan akses ke teks asli. |
| TR-T02 | D02, D03 | Pertanyaan Indonesia dengan bantuan Inggris dan saran Indonesia. Periksa masing-masing keluaran. |
| TR-T03 | D01, D02, D12 | Uji bahasa asli dan pilihan yang sama dengan sumber. Periksa satu ringkasan tanpa panggilan tambahan. |
| TR-T04 | D04, D08 | Pertanyaan Indonesia tentang rollback setelah deployment gagal. Pertahankan bahasa utama dan istilah teknis. |
| TR-T05 | D04 | Uji campuran seimbang dengan dan tanpa pertanyaan sebelumnya. Periksa urutan pemilihan bahasa termasuk preferensi otomatis. |
| TR-T06 | D05 | Latihan Inggris dengan bantuan Indonesia. Pastikan bahasa latihan dalam riwayat tetap Inggris. |
| TR-T07 | D07 | Uji gaji, persentase, periode, satuan dan versi. Cocokkan nilai, batas minimum dan maksimum dengan acuan. |
| TR-T08 | D07, D09 | Uji negasi, hipotesis dan tanggung jawab tim. Periksa pelaku, waktu serta perbedaan pengalaman nyata dan hipotetis. |
| TR-T09 | D06, D09 | Berikan tiga subpertanyaan dalam satu giliran. Periksa semua maksud pada ringkasan dan masukan Answer Engine. |
| TR-T10 | D10 | Bandingkan sumber angka yang kabur dengan kegagalan terjemahan saat sumber jelas. Periksa peringatan dan kelanjutan saran yang layak. |
| TR-T11 | D13 | Ganti bahasa saat saran sedang tampil. Periksa penerapan pada pertanyaan berikutnya dan penolakan cache yang bahasanya berbeda. |
| TR-T12 | D14 | Koreksi React menjadi React Native saat terjemahan berjalan. Pastikan hasil lama tidak menimpa koreksi. |
| TR-T13 | D11, D15 | Buka teks asli dan detail berulang pada kedua mode panel. Periksa keterbacaan, label bahasa, pembatasan data dan jumlah panggilan AI. |
| TR-T14 | D14, D15 | Akhiri sesi dan mulai sesi baru pada akun sama serta berbeda. Periksa penghapusan data sementara dan isolasi sesi. |
| TR-T15 | D12, D16 | Bandingkan bantuan aktif dan nonaktif. Verifikasi satu permintaan gabungan saat saran dibuat, waktu poin pertama, mutu makna, penggunaan token dan biaya aktual yang terukur. |

## M10 — [AI-Provider-Manager](../modules/PRD-AI-Provider-Manager.md)

Acuan ADR-003, ADR-007 · 18 skenario

| ID | Keputusan atau acuan | Skenario dan pemeriksaan penerimaan |
|---|---|---|
| APM-T01 | D01, D02, D03, D04, D05 | Uji adapter OpenAI melalui layanan server. Periksa streaming, struktur saran dan metadata penggunaan. |
| APM-T02 | D02, D04, D05, D16 | Uji adapter Deepgram dengan audio simulasi. Periksa pemisahan sumber, hasil dan durasi. |
| APM-T03 | D06, D13, D15, D27 | Validasi versi konfigurasi, kemampuan, status benchmark dan pemulihan ke versi yang layak. |
| APM-T04 | D06, D15, D18 | Gunakan model yang tidak tersedia atau format yang tidak kompatibel. Periksa penolakan dan status layanan. |
| APM-T05 | D07, D08, D09 | Simulasikan kunci salah atau kedaluwarsa. Periksa isolasi lingkungan dan tampilan tersamarkan. |
| APM-T06 | D10, D14 | Cabut dan rotasi kunci saat sesi aktif. Verifikasi penghentian akses lama dan pemulihan terkontrol. |
| APM-T07 | D07, D11, D12, D25 | Periksa frontend, Git, log dan laporan galat dengan kredensial simulasi. Pastikan MVP memakai kredensial server. |
| APM-T08 | D16, D19, D20 | Tunda pembukaan STT melewati lima detik. Verifikasi tiga jeda pemulihan dan **Coba lagi**. |
| APM-T09 | D19, D24 | Uji respons awal lambat, streaming terhenti dan batas total saran. Periksa pesan fungsi terdampak. |
| APM-T10 | D20 | Simulasikan retry SDK dan adapter. Verifikasi batas gabungan tiap operasi termasuk terjemahan bersama saran. |
| APM-T11 | D21 | Simulasikan rate limit dengan dan tanpa waktu tunggu. Periksa antrean serta pembuangan permintaan usang. |
| APM-T12 | D14, D20 | Ganti pertanyaan saat generasi atau jeda retry. Periksa pembatalan dan penolakan hasil lama. |
| APM-T13 | D16, D17, D18 | Simulasikan cadangan aktif dan nonaktif. Periksa syarat teknis, privasi, penolakan keamanan dan anggaran. |
| APM-T14 | D22, D23 | Picu lima kegagalan berurutan. Periksa isolasi layanan, waktu tunggu dan satu uji pemulihan berhasil atau gagal. |
| APM-T15 | D13, D14, D27 | Ganti konfigurasi saat sesi aktif. Bandingkan versi sesi lama, sesi baru dan penghentian darurat. |
| APM-T16 | D25, D26 | Rekonsiliasi token, durasi, estimasi dan biaya aktual termasuk permintaan yang dibatalkan. |
| APM-T17 | D18, D23, D26 | Habiskan anggaran simulasi. Periksa pemblokiran permintaan baru, retry dan fallback berbayar. |
| APM-T18 | D19, D23, D24, D28 | Ukur latensi rata-rata dan P95, tingkat kegagalan, status layanan serta biaya pemantauan. |

## M11 — [Privacy-and-Consent](../modules/PRD-Privacy-and-Consent.md)

Acuan ADR-004, ADR-005 · 11 skenario

| ID | Keputusan atau acuan | Skenario dan pemeriksaan penerimaan |
|---|---|---|
| PC-T04 | PRD modul | Tanpa konfirmasi asistensi, pemilih tab belum tersedia. Periksa panduan izin dan alur latihan mandiri. |
| PC-T05 | PRD modul | Batalkan persiapan. Periksa pelepasan trek, pembersihan dan kuota. |
| PC-T06 | PRD modul | Wawancara tanpa mikrofon tetap menghasilkan saran Meet. Periksa indikator kedua mode. |
| PC-T07 | PRD modul | Aktifkan analisis saja. Pastikan ucapan kandidat hanya masuk analisis. |
| PC-T08 | PRD modul | Aktifkan konteks secara eksplisit. Verifikasi waktu mulai penggunaan dan reset pilihan pada sesi berikutnya. |
| PC-T09 | PRD modul | Matikan mikrofon. Pastikan aliran dan pemakaian konteks mikrofon berhenti. |
| PC-T10 | PRD modul | Cabut konteks saat generasi berlangsung. Periksa cache, hasil tertunda dan analisis yang masih diizinkan. |
| PC-T11 | PRD modul | Tutup sesi normal dan dengan kegagalan analisis. Periksa penghapusan audio dan transkrip serta isi analitik. |
| PC-T12 | PRD modul | Periksa opt-out Deepgram, penyamaran metadata dan tag pada koneksi awal serta pemulihan. |
| PC-T13 | PRD modul | Periksa store=false, minimisasi masukan, pengaturan berbagi dan bukti retensi OpenAI. |
| PC-T14 | PRD modul | Gunakan data simulasi untuk memeriksa penyaringan log, telemetry dan pelaporan galat. |

## M12 — [AI-Usage-Manager](../modules/PRD-AI-Usage-Manager.md)

Acuan ADR-007, ADR-006 · 10 skenario

| ID | Keputusan atau acuan | Skenario dan pemeriksaan penerimaan |
|---|---|---|
| AUM-T01 | PRD modul | Cocokkan token input dan output dengan laporan percobaan. |
| AUM-T02 | PRD modul | Uji cache dan reasoning yang termasuk kategori lain. Verifikasi biaya tunggal. |
| AUM-T03 | PRD modul | Uji satu aliran dengan pembulatan durasi sesuai penyedia. |
| AUM-T04 | PRD modul | Uji dua aliran 30 menit dan mikrofon aktif sebagian. Periksa durasi tagihan dan waktu sesi pengguna 30 menit. |
| AUM-T05 | PRD modul | Batalkan dan ulangi permintaan. Periksa biaya setiap percobaan yang ditagih. |
| AUM-T06 | PRD modul | Gabungkan terjemahan dan saran. Pastikan satu biaya untuk dua fitur. |
| AUM-T07 | PRD modul | Cocokkan kelompok USG dan total dengan transaksi sumber. |
| AUM-T08 | PRD modul | Ganti tarif lalu verifikasi perhitungan historis tetap sesuai versi. |
| AUM-T09 | PRD modul | Uji kurs, margin 5% dan penggantian estimasi saat tagihan tersedia. |
| AUM-T10 | PRD modul | Cocokkan laporan terlambat dengan estimasi. Periksa rekonsiliasi berulang tanpa biaya ganda. |

