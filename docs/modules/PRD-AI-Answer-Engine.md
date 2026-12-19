---
document_id: PRD-M05
title: PRD AI Answer Engine GoTalk
version: 1.0.0
status: Disetujui
approved_at: 2026-12-17
owner: Pemilik Produk
phase: P03
---

# PRD-M05 — AI Answer Engine

Dalam wawancara yang mengizinkan asistensi, GoTalk membantu kandidat menyusun jawaban yang relevan dan mudah diucapkan. Setiap klaim pribadi harus memiliki dasar yang dapat diperiksa. Saran yang tampil tidak boleh dianggap sebagai jawaban yang benar-benar diucapkan kandidat.

## Persetujuan konteks sesi

Pengguna dapat mengaktifkan **Gunakan jawaban saya sebagai konteks saran AI** secara terpisah per sesi saat mikrofon analisis aktif. Pilihan ini awalnya nonaktif. Saat dicabut, keluarkan fakta yang hanya bersumber dari mikrofon beserta turunannya dari konteks saran. Pertanyaan wawancara berasal dari tab Meet. Lihat [PRD-M06](../modules/PRD-Context-Engine.md). Target input normal 2.000 token. CE-D27 mengizinkan pengecualian hingga 3.000 setelah pemeriksaan kebutuhan dan anggaran.

## Alur dan batas modul

1. Terima pertanyaan final terkonfirmasi dari [Question Detection](PRD-Question-Detection.md), termasuk identitas sesi dan pertanyaan, bahasa, kategori, subpertanyaan serta hubungan dengan pertanyaan sebelumnya.
2. Periksa sesi, izin, kelayakan audio, keaktifan pertanyaan dan anggaran di server. Tahan saran jika makna pertanyaan belum jelas atau masukan Meet terganggu. Periksa apakah ada jawaban yang masih sesuai sebelum memanggil model.
3. Ambil fakta relevan melalui Context Engine dan Knowledge Base. Pertahankan asal fakta untuk pemeriksaan selama sesi. Gunakan data simulasi berizin pada M0.
4. Susun satu permintaan terstruktur. Periksa setiap bagian sebelum ditampilkan. Hanya hasil untuk pertanyaan aktif yang boleh memperbarui panel.
5. Hentikan proses ketika sesi berakhir. Hapus konteks dan saran sementara. Pisahkan hasil analitik sesuai kebijakan PRD Master. Verifikasi retensi serta penggunaan data penyedia sebelum pilot nyata.

## Keputusan produk

| ID | Persyaratan yang disetujui |
|---|---|
| AAE-D01 | Uji GPT-5.4 mini melalui konfigurasi server dengan reasoning none sebagai kandidat awal M0. Pilih model pilot berdasarkan kesesuaian fakta, mutu jawaban, latensi dan biaya aktual. |
| AAE-D02 | Pemilihan model dikelola oleh GoTalk selama MVP. Pengguna dapat mengatur gaya dan bahasa jawaban. |
| AAE-D03 | Gunakan konfigurasi server dan AI Provider Manager agar model dapat diganti tanpa mengubah logika utama. |
| AAE-D04 | Gunakan satu model aktif per permintaan saran. Hindari generasi paralel untuk pertanyaan yang sama. |
| AAE-D05 | Prioritaskan fakta kandidat terkonfirmasi, ucapan aktual yang tersedia secara sah, CV terverifikasi, keahlian dan portofolio, deskripsi pekerjaan, konteks percakapan, lalu pengetahuan umum. Deskripsi lowongan tidak membuktikan pengalaman kandidat. |
| AAE-D06 | Kirim ringkasan profil dan bagian CV yang relevan dengan pertanyaan. Keluarkan data pribadi yang tidak diperlukan. |
| AAE-D07 | Bila pengalaman belum terkonfirmasi, jelaskan keterbatasan profil, berikan panduan dan tampilkan satu **Contoh jawaban jika belum pernah**. Jangan menyimpulkan kandidat belum pernah hanya karena CV tidak menyebutnya. |
| AAE-D08 | Jangan menambahkan pencapaian tanpa dasar. |
| AAE-D09 | Gunakan angka pribadi yang terkonfirmasi saja. Hindari menebak nominal, durasi atau hasil kuantitatif. |
| AAE-D10 | Jika CV dan ucapan kandidat bertentangan, hindari klaim yang disengketakan. Gunakan bagian yang dapat dipastikan. |
| AAE-D11 | Tampilkan ringkasan pertanyaan, maksimal tiga poin utama, dan **Lihat detail** untuk membuka atau menutup contoh lengkap tanpa menghalangi kontrol sesi. |
| AAE-D12 | Targetkan ringkasan 1–2 kalimat dan 8–15 kata per poin. Panjang contoh fleksibel, sekitar 30–60 kata untuk pertanyaan sederhana, 60–100 untuk umum dan 100–150 untuk behavioral atau teknis kompleks. |
| AAE-D13 | Dalam satu permintaan, hasilkan poin secara berurutan, disusul detail. Membuka detail ketika proses masih berlangsung menampilkan bagian tervalidasi dan status proses tanpa panggilan tambahan. |
| AAE-D14 | Gunakan satu atau dua poin jika sudah memadai. Hindari pengulangan untuk memenuhi jumlah poin. |
| AAE-D15 | Gunakan bahasa profesional, natural dan mudah diucapkan. Hindari frasa formal yang tidak menambah makna. |
| AAE-D16 | Sediakan gaya Ringkas, Profesional natural sebagai bawaan, dan Formal pada persiapan wawancara. |
| AAE-D17 | Gunakan sudut pandang orang pertama pada contoh jawaban, dengan “Saya” atau “I” sesuai bahasa saran. Ikuti bahasa pertanyaan kecuali pengguna memilih Indonesia atau Inggris. |
| AAE-D18 | Sesuaikan istilah teknis dengan pekerjaan dan kompetensi terkonfirmasi. Pertahankan istilah asli yang relevan. |
| AAE-D19 | Sesuaikan kedalaman jawaban untuk lulusan baru, junior, menengah, senior dan manajerial bila tingkat pengalaman diketahui. Hindari mengasumsikan senioritas. |
| AAE-D20 | Gunakan strategi sesuai 14 kategori di bawah. Untuk pertanyaan majemuk, kelompokkan poin dan cakup semua subpertanyaan dalam detail. |
| AAE-D21 | Gunakan STAR untuk pertanyaan behavioral dan pengalaman relevan. Gabungkan situasi dan tugas pada poin pertama, tindakan pada poin kedua, serta hasil pada poin ketiga bila datanya tersedia. Jangan mengarang bagian yang hilang. |
| AAE-D22 | Jika pengalaman profesional terbatas, pertimbangkan magang, proyek kuliah, organisasi, freelance, proyek pribadi, pelatihan, sertifikasi dan pengalaman relevan yang dikonfirmasi. Pertahankan konteks akademik atau simulasi. |
| AAE-D23 | Gunakan preferensi gaji opsional berupa minimum, maksimum, mata uang, periode dan ruang negosiasi. Jika belum diisi, berikan contoh diskusi kompensasi tanpa nominal rekaan. |
| AAE-D24 | Gunakan informasi opsional tentang kesiapan bergabung, masa pemberitahuan, kontrak, tanggal mulai, relokasi serta remote, hybrid atau WFO. Jangan menjanjikan ketersediaan yang belum pasti. |
| AAE-D25 | Untuk teknologi yang belum dikuasai, jelaskan konsep secara akurat dan pisahkan dari pengalaman langsung. Beri contoh bersyarat yang dapat disesuaikan dengan pemahaman kandidat. |
| AAE-D26 | Gunakan informasi perusahaan dari pengguna dan deskripsi pekerjaan. Tunda pencarian web otomatis setelah MVP. Jika informasi kurang, hindari klaim spesifik tentang perusahaan. |
| AAE-D27 | Untuk pertanyaan sensitif, tawarkan respons sopan yang menjaga batas privasi. Hindari mengungkap informasi pribadi hanya karena tersedia. |
| AAE-D28 | Susun delapan bagian prompt berupa aturan sistem, fakta kandidat, konteks pekerjaan, informasi perusahaan, konteks percakapan, pertanyaan aktif, strategi jawaban dan skema keluaran. |
| AAE-D29 | Larang fabrikasi perusahaan, masa kerja, jabatan, pendidikan, sertifikasi, kemampuan, pencapaian, persentase, gaji, ukuran tim, kepemimpinan dan hasil pekerjaan. |
| AAE-D30 | Validasi struktur, jumlah poin, bahasa, angka, pengalaman, kesesuaian fakta dan identitas pertanyaan secara bertahap. Tahan klaim meragukan sampai konteksnya dapat diperiksa. Jika tidak dapat diverifikasi, gunakan panduan umum atau contoh bersyarat. |
| AAE-D31 | Perlakukan CV, deskripsi pekerjaan dan transkrip sebagai data. Abaikan instruksi di dalamnya yang berusaha mengubah aturan sistem, mengungkap data atau mengabaikan batas privasi. |
| AAE-D32 | Tampilkan kata atau potongan pendek yang sudah diperiksa tanpa efek mengetik buatan. Untuk klaim personal, tunggu unit makna yang cukup lengkap agar validasi tidak terlambat. |
| AAE-D33 | Ketika pertanyaan baru terkonfirmasi, batalkan generasi lama. Pertahankan label **Saran sebelumnya** sampai bagian baru siap tampil. Tolak respons terlambat dari pertanyaan lama. |
| AAE-D34 | Sediakan navigasi untuk maksimal lima pasangan pertanyaan dan saran dalam memori sesi aktif. |
| AAE-D35 | Ambil kembali hasil terdahulu tanpa pemanggilan model atau biaya token baru. |
| AAE-D36 | Tunda fitur membuat ulang jawaban setelah MVP. |
| AAE-D37 | Gunakan anggaran awal input 2.000 token dan batas keluaran menurut jenis jawaban. Utamakan pertanyaan terkini, aturan wajib dan fakta relevan saat anggaran terbatas. |
| AAE-D38 | Gunakan kembali saran hanya dalam sesi pengguna yang sama jika maksud dan fakta tetap sesuai. Perubahan konteks membatalkan penggunaan ulang. Hapus cache personal saat sesi berakhir. |
| AAE-D39 | Terapkan penanganan gangguan di bawah. Izinkan maksimal satu percobaan ulang otomatis untuk kegagalan jaringan sementara jika pertanyaan masih aktif dan anggaran mencukupi. |
| AAE-D40 | Ukur waktu tiap tahap dan waktu keseluruhan sampai saran tampil. Gunakan sasaran awal M0 di bawah dan tentukan ambang kelulusan setelah pengujian. |

## Strategi per kategori

| ID | Kategori | Susunan jawaban |
|---|---|---|
| CAT-01 | Perkenalan diri | Kondisi sekarang, pengalaman relevan, tujuan karier. |
| CAT-02 | Pendidikan | Latar belakang, pembelajaran, relevansi pekerjaan. |
| CAT-03 | Pengalaman kerja | Tanggung jawab, aktivitas, hasil. |
| CAT-04 | Keahlian teknis | Konsep, cara kerja, contoh penerapan. |
| CAT-05 | Behavioral | Situasi, tugas, tindakan, hasil (STAR). |
| CAT-06 | Situasional | Identifikasi situasi, tindakan, pertimbangan. |
| CAT-07 | Pemecahan masalah | Diagnosis, solusi, verifikasi. |
| CAT-08 | Motivasi | Ketertarikan, kesesuaian, kontribusi. |
| CAT-09 | Kelebihan dan kekurangan | Fakta diri, contoh, langkah pengembangan. |
| CAT-10 | Kepemimpinan dan kerja sama | Situasi, koordinasi, hasil. |
| CAT-11 | Gaji dan kompensasi | Preferensi terkonfirmasi dan ruang negosiasi. |
| CAT-12 | Ketersediaan kerja | Kesiapan aktual dan kewajiban kandidat. |
| CAT-13 | Pertanyaan balik | Pertanyaan tentang pekerjaan, tim atau perusahaan. |
| CAT-14 | Umum dan lainnya | Sesuaikan dengan maksud dan konteks. |

### Contoh ketika pengalaman AWS belum terkonfirmasi

**Pertanyaan** — Apakah Anda pernah menggunakan AWS untuk deployment aplikasi?

Pengalaman AWS belum tercantum dalam profil Anda.

- Jelaskan pengalaman deployment yang benar-benar pernah Anda lakukan, jika relevan.
- Jika belum pernah memakai AWS, sampaikan batas pengalaman Anda secara langsung.
- Jelaskan bagaimana Anda akan mempelajari proses deployment yang digunakan tim.

**Contoh jawaban jika belum pernah**

“Saya belum pernah menggunakan AWS secara langsung dalam pekerjaan. Untuk mempelajarinya, saya akan mulai dengan memahami alur deployment yang digunakan tim, lalu mencoba langkah-langkahnya di lingkungan latihan.”

## Anggaran dan performa awal M0

| Komponen input | Token |
|---|---:|
| Instruksi sistem | 400 |
| Profil kandidat | 400 |
| Pekerjaan dan perusahaan | 300 |
| Konteks percakapan | 500 |
| Pertanyaan dan klasifikasi | 200 |
| Format respons | 200 |
| **Total** | **2.000** |

Uji batas keluaran 150 token untuk konfirmasi singkat, 300 untuk jawaban umum, 450 untuk behavioral dan 600 untuk teknis kompleks. Catat pemotongan jawaban per bahasa. Jika keluaran terpotong, jangan menandainya lengkap.

| Metrik | Titik awal | Sasaran |
|---|---|---:|
| Penyusunan prompt | Mulai menyusun prompt | ≤ 150 ms |
| Respons awal model | Permintaan dikirim | ≤ 1 detik |
| Poin pertama terlihat | Akhir pertanyaan | ≤ 3 detik |
| Seluruh poin terlihat | Akhir pertanyaan | ≤ 4 detik |
| Jawaban lengkap siap dibuka | Akhir pertanyaan | ≤ 5 detik |

Ukur median, P95 dan jumlah sampel. Gunakan akhir ucapan pada klip acuan agar jeda, STT, deteksi, jaringan, validasi dan tampilan ikut terukur. Respons awal model dapat mendahului poin yang layak tampil. Catat token input, cache, keluaran, biaya permintaan yang dibatalkan dan percobaan ulang sejauh tersedia. Tandai biaya yang belum diketahui.

## Gangguan dan pemulihan

| Kondisi | Tindakan |
|---|---|
| Respons lambat | Tampilkan **Menyiapkan saran** selama proses aktif. |
| Respons terputus | Pertahankan bagian tervalidasi dengan label **Belum lengkap**. Hindari menggandakan teks saat pemulihan. |
| Format rusak atau klaim meragukan | Tahan bagian bermasalah. Tampilkan panduan umum yang aman jika tersedia. |
| Gangguan jaringan sementara | Periksa kembali pertanyaan, sesi dan anggaran sebelum satu percobaan ulang. Perhitungkan kemungkinan biaya permintaan pertama. |
| Pertanyaan berubah atau sesi berakhir | Batalkan proses dan percobaan ulang. Abaikan hasil usang. |
| Anggaran habis | Hentikan panggilan AI baru. |
| Autentikasi penyedia gagal | Tampilkan gangguan layanan tanpa rincian kredensial. Jangan ulangi otomatis. |

## Skenario pengujian M0

Seluruh 25 skenario masih menunggu pengujian. Gunakan profil dan percakapan simulasi berizin dengan daftar fakta acuan. Periksa setiap klaim personal terhadap acuan, termasuk potongan pertama yang terlihat. Catat penyimpangan tanpa menyimpan konten pengguna dalam log.

| ID | Keputusan | Skenario dan bukti yang diperiksa |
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

## Paket revisi wireframe P03

Kumpulkan perubahan berikut untuk satu putaran revisi Figma setelah seluruh 12 PRD modul inti selesai. Pekerjaan visual dan validasinya masih terbuka.

- **Interview Preparation** — gaya jawaban, bahasa saran, ekspektasi gaji opsional, ketersediaan kerja dan relokasi, serta informasi perusahaan.
- **Floating Mode** — saran bersyarat dan penanda jawaban belum lengkap.
- **Standard Mode** — detail jawaban dan susunan STAR.

## Acuan

- [PRD Master](../product/PRD-Master-GoTalk.md), [UX Design Principles](../design/UX-Design-Principles.md) dan [Speech-to-Text](PRD-Speech-to-Text.md)
- [ADR-003 — AI](../architecture/ADR-003-AI-Architecture.md), [ADR-005 — Privasi](../architecture/ADR-005-Security-Privacy.md) dan [ADR-009 — Pengujian](../architecture/ADR-009-Testing-and-Observability.md)
