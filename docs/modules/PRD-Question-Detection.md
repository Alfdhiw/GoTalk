---
document_id: PRD-M04
title: PRD Question Detection GoTalk
version: 1.0.0
status: Disetujui
approved_at: 2026-12-17
owner: Pemilik Produk
phase: P03
---

# PRD-M04 — Question Detection

Pada wawancara berizin, server menentukan apakah pewawancara meminta jawaban kandidat dan apakah konteksnya sudah cukup untuk menghasilkan saran. Modul ini menerima keluaran [Speech-to-Text](PRD-Speech-to-Text.md) dan menentukan kapan AI Answer Engine boleh bekerja.

## Persetujuan konteks sesi

Pengguna dapat mengaktifkan **Gunakan jawaban saya sebagai konteks saran AI** secara terpisah per sesi saat mikrofon analisis aktif. Pilihan ini awalnya nonaktif. Saat dicabut, keluarkan fakta yang hanya bersumber dari mikrofon beserta turunannya dari konteks saran. Pertanyaan wawancara berasal dari tab Meet. Lihat [PRD-M06](../modules/PRD-Context-Engine.md).

## Alur keputusan

1. Periksa sesi, sumber, identitas aliran dan segmen. Abaikan hasil usang, aliran yang telah dihentikan dan duplikasi teknis. Selama audio Meet terganggu, tahan saran baru.
2. Identifikasi maksud dan penerima ucapan. Abaikan percakapan yang tidak memerlukan bantuan. Jika penerima atau maknanya meragukan, tunggu konteks berikutnya.
3. Gabungkan segmen final yang berkaitan. Periksa kelengkapan, koreksi, pertanyaan lanjutan dan pengulangan. Hindari menggabungkan ucapan yang dipisahkan oleh kehilangan audio tanpa memeriksa keutuhan maksudnya.
4. Gunakan saran yang masih sesuai jika tersedia. Untuk pertanyaan baru yang layak, teruskan identitas pertanyaan, teks final, bahasa, subpertanyaan, kategori, serta kaitan dengan konteks sebelumnya ke AI Answer Engine. Satu pertanyaan terkonfirmasi hanya boleh memicu satu permintaan saran aktif.
5. Kaitkan hasil dengan pertanyaan aktif. Hapus konteks sementara saat sesi berakhir. Jangan memasukkan isi wawancara ke log pengujian atau telemetri.

## Keputusan produk

| ID | Persyaratan yang disetujui |
|---|---|
| QD-D01 | Gunakan aturan ringan sebagai pembanding M0. Uji klasifikasi AI tambahan secara selektif untuk kasus ambigu jika anggaran memungkinkan. Bandingkan peningkatan akurasi dengan biaya dan latensi. |
| QD-D02 | Jalankan deteksi, pengelolaan status, deduplikasi dan keputusan pemanggilan AI di server GoTalk. |
| QD-D03 | Gunakan transkrip sementara hanya untuk menyiapkan konteks. Tunggu transkrip final yang cukup utuh sebelum memicu jawaban. |
| QD-D04 | Selama wawancara langsung, gunakan audio tab Meet sebagai sumber pertanyaan. Mikrofon kandidat mendukung analisis jawaban dan penggunaan konteks sesuai CE-D05. |
| QD-D05 | Saring setiap segmen final sebelum mempertimbangkan pemanggilan LLM. Lewati pemanggilan untuk ucapan yang jelas tidak relevan. |
| QD-D06 | Proses pertanyaan langsung dalam bahasa Indonesia, Inggris atau campuran setelah maksudnya jelas. |
| QD-D07 | Kenali perintah yang meminta jawaban, seperti “Ceritakan tentang diri Anda” dan “Explain how a REST API works”, meski tanpa tanda tanya. |
| QD-D08 | Kenali permintaan tidak langsung seperti “Saya ingin tahu lebih jauh pengalaman Anda mengelola server Linux.” |
| QD-D09 | Untuk konfirmasi, sarankan jawaban singkat berdasarkan fakta kandidat. Jangan mengiyakan pengalaman yang belum terkonfirmasi. |
| QD-D10 | Kenali kesempatan bertanya balik sebagai CAT-13. Sarankan topik relevan seperti tanggung jawab, tim, target masa percobaan, karier atau tahapan seleksi. |
| QD-D11 | Abaikan sapaan, ucapan terima kasih, tanda memahami dan permintaan menunggu. Informasi relevan tentang perusahaan dapat menjadi konteks sementara tanpa memicu jawaban. |
| QD-D12 | Abaikan permintaan operasional seperti mengecek suara, menyalakan kamera atau berbagi layar. |
| QD-D13 | Abaikan pertanyaan retoris yang hanya menegaskan pernyataan. Proses permintaan pendapat yang jelas dan tunggu jika ambigu. |
| QD-D14 | Abaikan pertanyaan kepada peserta lain. Jika penerima belum jelas, tunggu konteks. Audio tab saja tidak memastikan identitas setiap pembicara. |
| QD-D15 | Gunakan 14 kategori MVP di bawah untuk klasifikasi. |
| QD-D16 | Tetapkan satu kategori utama untuk pengelompokan analitik dan maksimal dua kategori pendukung untuk membantu menyusun saran. |
| QD-D17 | Gunakan kategori secara internal selama wawancara. Tampilkan pada hasil analitik bila relevan. Pertahankan fokus Floating Mode pada ringkasan dan saran. |
| QD-D18 | Gabungkan segmen yang saling melengkapi. Jeda 800 ms merupakan parameter awal STT. Tunggu kelanjutan bila kalimat masih menggantung meski jeda lebih panjang. |
| QD-D19 | Untuk beberapa pertanyaan dalam satu giliran bicara, pertahankan seluruh subpertanyaan dalam satu permintaan AI terstruktur. |
| QD-D20 | Tampilkan maksimal tiga poin utama. Kelompokkan bagian terkait dan pastikan detail mencakup seluruh subpertanyaan. |
| QD-D21 | Hubungkan pertanyaan lanjutan singkat dengan konteks yang tersedia. Untuk “Versi berapa?” setelah pembahasan Laravel, pertahankan topiknya tanpa menebak versi. Jangan anggap saran AI sebagai ucapan kandidat. |
| QD-D22 | Utamakan koreksi terakhir dari pewawancara. Jika React dikoreksi menjadi React Native, batalkan proses yang sudah tidak relevan dan gunakan topik yang diperbaiki. |
| QD-D23 | Setelah pertanyaan baru terkonfirmasi, hentikan pembuatan saran lama. Tampilkan **Saran sebelumnya** sampai teks baru mulai muncul. Abaikan respons lama yang terlambat. |
| QD-D24 | Cegah pemicu ganda sepanjang sesi berdasarkan identitas aliran, segmen, waktu, isi dan status pemrosesan. Bedakan pengiriman ulang teknis dari pengulangan nyata. |
| QD-D25 | Jika pewawancara sengaja mengulang pertanyaan dan konteks tetap sama, gunakan kembali saran yang tersedia tanpa memanggil AI lagi. Proses perubahan maksud atau tambahan informasi sebagai lanjutan. |
| QD-D26 | Uji rentang 15 detik dan kemiripan teks 90% sebagai petunjuk awal. Periksa maksud meski teks sangat mirip. Simpan maksimal lima pasangan pertanyaan dan saran di memori sesi sesuai UX-D11. Batas 15 detik tidak membatasi pencegahan duplikasi teknis. |
| QD-D27 | Seimbangkan pertanyaan terlewat dan pemicu keliru dengan prioritas menghindari saran menyesatkan. Proses permintaan jelas segera dan tahan yang belum dapat dipercaya. |
| QD-D28 | Sediakan **Deteksi pertanyaan terakhir** pada MVP. Periksa ulang transkrip final terbaru yang masih tersedia dengan aturan kualitas dan deduplikasi yang sama. Jangan mengambil kembali audio yang dibuang atau membuat ulang saran yang tersedia. Jika tidak ada pertanyaan layak, tampilkan penjelasan singkat. |
| QD-D29 | Ukur kecepatan deteksi dan waktu saran pertama sesuai sasaran awal M0 di bawah. |
| QD-D30 | Evaluasi kualitas deteksi, latensi, jumlah panggilan AI dan biaya menggunakan simulasi berlabel. Tetapkan ambang kelulusan setelah bukti M0 tersedia. |

## Kategori pertanyaan

| ID | Kategori | Contoh |
|---|---|---|
| CAT-01 | Perkenalan diri | Ceritakan tentang diri Anda. |
| CAT-02 | Pendidikan | Mengapa memilih jurusan itu? |
| CAT-03 | Pengalaman kerja | Apa tanggung jawab Anda sebelumnya? |
| CAT-04 | Keahlian teknis | Bagaimana cara kerja indeks basis data? |
| CAT-05 | Behavioral | Ceritakan pengalaman Anda menghadapi konflik. |
| CAT-06 | Situasional | Apa yang akan Anda lakukan jika proyek terlambat? |
| CAT-07 | Pemecahan masalah | Bagaimana Anda menyelidiki penyebab server berhenti? |
| CAT-08 | Motivasi | Mengapa tertarik bergabung di sini? |
| CAT-09 | Kelebihan dan kekurangan | Apa kelemahan terbesar Anda? |
| CAT-10 | Kepemimpinan dan kerja sama | Bagaimana Anda memimpin tim? |
| CAT-11 | Gaji dan kompensasi | Berapa ekspektasi gaji Anda? |
| CAT-12 | Ketersediaan kerja | Kapan Anda bisa mulai? |
| CAT-13 | Pertanyaan balik | Ada yang ingin Anda tanyakan kepada kami? |
| CAT-14 | Umum dan lainnya | Apa kegiatan Anda di luar pekerjaan? |

Gunakan CAT-14 hanya untuk permintaan yang memang layak dijawab. Ucapan yang diabaikan tidak masuk kategori analitik. Saat membandingkan perkembangan, ikuti kelompok kategori utama, posisi, bahasa dan mode sesi pada PRD Master.

## Pengukuran M0

| Pengukuran | Sasaran awal |
|---|---:|
| Aturan dasar | ≤ 50 ms |
| Klasifikasi standar | ≤ 200 ms |
| Analisis tambahan untuk kasus ambigu | ≤ 500 ms |
| Saran pertama terlihat sejak akhir pertanyaan | ≤ 3 detik |

Mulai pengukuran deteksi ketika segmen final yang diperlukan tersedia. Catat waktu tiap tahap serta median, P95 dan jumlah sampel per jalur. Untuk alur penuh, gunakan akhir ucapan dari acuan agar jeda dan latensi STT ikut terhitung. Jika modul hilir belum tersedia, tandai hasil sebagai belum terukur.

Gunakan klip simulasi berizin dengan label penerima, maksud, batas pertanyaan, kategori dan tindakan yang diharapkan. Bandingkan aturan dasar dan klasifikasi selektif pada masukan yang sama. Hitung satu kelompok subpertanyaan dalam satu giliran sebagai satu permintaan terstruktur. Catat cakupan subpertanyaan secara terpisah.

- Ukur precision, recall dan F1 berdasarkan kecocokan satu deteksi dengan satu pertanyaan acuan. Hitung false positive rate terhadap seluruh contoh negatif dan missed question rate terhadap seluruh pertanyaan acuan.
- Laporkan proporsi pemicu ganda dan pemicu sebelum pertanyaan lengkap terhadap seluruh pemicu. Pisahkan hasil otomatis dan pemulihan manual agar pertanyaan terlewat tetap terlihat.
- Laporkan latensi deteksi, panggilan AI dan biaya per pertanyaan acuan. Pisahkan klasifikasi dari pembuatan saran. Tandai biaya yang belum terukur.

## Skenario pengujian M0

Seluruh 20 skenario belum dijalankan. Gunakan simulasi untuk interaksi MVP yang belum diimplementasikan. Catat keterbatasan simulasi pada hasil.

| ID | Keputusan | Skenario dan hasil yang diperiksa |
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

## Acuan

- [PRD Master](../product/PRD-Master-GoTalk.md) dan [PRD-M03](PRD-Speech-to-Text.md)
- [ADR-003](../architecture/ADR-003-AI-Architecture.md) dan [ADR-009](../architecture/ADR-009-Testing-and-Observability.md)
- [UX Design Principles](../design/UX-Design-Principles.md) dan [Session States](../design/Session-States.md)
