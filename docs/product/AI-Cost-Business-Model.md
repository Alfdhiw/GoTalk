---
document_id: GOTALK-P01-04
title: Biaya AI & Model Bisnis — GoTalk
version: 1.1.0
status: Disetujui
task_status: Selesai
completed_at: 2026-12-06
started_at: 2026-12-04
phase: P01 — Perencanaan Produk
owner: Pemilik Produk
created_at: 2026-12-04
updated_at: 2026-12-07
language: id
approved_at: 2026-12-07
approved_by: Pemilik Produk
dependencies:
  - Product-Vision.md
  - Market-Competitor-Analysis.md
  - Product-Scope-MVP.md
  - PRD-Master-GoTalk.md
  - supporting/product-vision/Assumption-Register.md
  - supporting/product-vision/Review-Log.md
---

# Biaya AI & Model Bisnis — GoTalk

## 1. Tujuan dan status

P01-04 ditutup melalui PV-R33 pada 6 Desember 2026 dengan persetujuan versi 1.0.0. Versi 1.1.0 menyelaraskan aturan pilot dari COST-D02 dan COST-D03 dengan [PRD Master](PRD-Master-GoTalk.md#aturan-penggunaan-dan-bisnis) melalui PV-R69. Penyelenggara GoTalk menanggung biaya pilot dengan anggaran tunai Rp500.000 per bulan. Lima pengguna aktif per bulan menjadi skenario simulasi biaya. Harga dan biaya aktual dievaluasi setelah aplikasi tersedia sesuai urutan di [Product Roadmap](Product-Roadmap.md). Riwayat keputusan tersedia di [Log Peninjauan](supporting/product-vision/Review-Log.md).

Acuan: [Visi Produk](Product-Vision.md), [Analisis Pasar & Pesaing](Market-Competitor-Analysis.md), [Cakupan MVP yang disetujui](Product-Scope-MVP.md), serta [Daftar Asumsi](supporting/product-vision/Assumption-Register.md). Seluruh 16 hipotesis awal tetap belum divalidasi. Riset langsung dan pengujian kemauan membayar dilakukan setelah aplikasi tersedia; kelengkapan rencana dan persetujuan Pemilik Produk tetap diperlukan pada tahap perencanaan.

## 2. Hal yang menimbulkan biaya

| Aktivitas | Pemicu biaya | Ketidakpastian penting |
|---|---|---|
| Asistensi wawancara nyata berizin | Audio yang diproses, saran teks dan konteks yang dikirim ulang | Durasi tertagih, jumlah pertanyaan, latensi, sumber audio dan pemilihan layanan |
| Latihan AI lengkap | Percakapan, analisis, dan bila memakai suara: transkripsi serta keluaran suara | Bentuk interaksi, durasi, volume dan pertanyaan lanjutan belum ditetapkan |
| Penilaian otomatis setelah sesi | Teks pertanyaan dan jawaban aktual, skor serta penjelasan | Rubrik, panjang data, pemicu dan jumlah panggilan belum ditetapkan |
| Analisis ulang | Pemrosesan ulang pertanyaan dan jawaban ketika tersedia secara sah | Frekuensi belum ditentukan; tidak dijamin tersedia dan bukan izin menyimpan jawaban |
| Profil dan CV PDF | Ekstraksi teks, kemungkinan OCR untuk PDF pindai, serta pemeriksaan fakta | Metode ekstraksi, dukungan PDF pindai, batas halaman dan biaya OCR belum ditentukan |
| Riwayat analitik | Penyimpanan hasil, pembacaan, pencadangan, akses dan pelaksanaan penghapusan | Durasi sampai pengguna menghapus dan kapasitas bertambah seiring jumlah sesi; biaya belum diketahui |
| Operasi layanan | Server, jaringan, keamanan, pemantauan, dukungan, pengujian dan gangguan | Kapasitas, skala, pajak, kurs, biaya pembayaran setelah tersedia dan biaya tetap belum diketahui |

Penilaian manfaat setelah wawancara nyata mengikuti PV-D09; tidak ada kewajiban panggilan AI untuk mengumpulkannya. Latihan dan wawancara nyata dipisahkan. Riwayat analitik tetap disimpan sampai dihapus pengguna; penghapusan per sesi dan seluruh riwayat mengikuti MVP-AN07–MVP-AN08. Analisis ulang hanya bila jawaban serta konteks pertanyaan masih tersedia secara sah dan belum dihapus. Rincian teknis penghapusan belum diputuskan.

## 3. Acuan harga layanan untuk ilustrasi

Harga berikut dicatat dari halaman resmi yang diakses pada **4 Desember 2026**. Nilai USD, dapat berubah, dan perlu diperiksa kembali sebelum pengadaan. Ketersediaan, syarat pemrosesan data, mutu Bahasa Indonesia/Inggris, latensi, serta kecocokan teknis belum diuji. Contoh memakai dua penyedia hanya untuk memperlihatkan cara menghitung; tidak memilih arsitektur atau menyatakan kombinasi tersebut siap digunakan.

| Komponen contoh | Harga yang tercantum | Sumber |
|---|---|---|
| OpenAI `gpt-live-transcribe`, transkripsi streaming | USD 0,017 per menit audio | [Dokumentasi model OpenAI](https://developers.openai.com/api/docs/models/gpt-live-transcribe); [harga API OpenAI](https://developers.openai.com/api/docs/pricing) |
| Google `gemini-2.5-flash-lite`, teks, tarif Standard berbayar | USD 0,10 per 1 juta token input teks dan USD 0,40 per 1 juta token output, termasuk token thinking | [Harga Gemini Developer API](https://ai.google.dev/gemini-api/docs/pricing#gemini-2.5-flash-lite) |

Tarif gratis, diskon cache/batch, pajak, kurs, dan kontrak khusus tidak diasumsikan. Token adalah satuan pemakaian model, bukan jumlah kata atau jumlah pengguna. Keluaran panjang, konteks yang dikirim berulang, token thinking, dan percobaan ulang dapat menaikkan biaya. Memakai dua penyedia dapat menambah integrasi dan pemindahan data; persyaratan dan izin harus ditinjau sebelum implementasi.

## 4. Contoh biaya variabel AI per pengguna per bulan

Pemilik Produk menyetujui gambaran 30 menit asistensi, 20 menit latihan, satu analisis, dan satu PDF per pengguna per bulan sebagai **asumsi dasar perencanaan** melalui PV-R12. Ini **simulasi aritmetika, bukan bukti atau prediksi pemakaian**. Asumsi semua audio berikut benar-benar tertagih; masing-masing menit telah memasukkan seluruh aliran yang ditranskripsikan, tanpa biaya transkripsi ganda. Jumlah token adalah total seluruh panggilan per aktivitas, termasuk konteks berulang dan thinking, bukan per pertanyaan. Satu unggahan PDF diasumsikan telah diekstrak sebagai teks tanpa OCR berbayar. Hanya satu analisis sesi dicontohkan; kuantitas aktual dapat berbeda.

Rumus: `biaya = menit audio × 0,017 + token input ÷ 1.000.000 × 0,10 + token output ÷ 1.000.000 × 0,40`.

| Aktivitas per pengguna dalam satu bulan | Audio tertagih | Token input / output | Biaya audio | Biaya teks | Total USD |
|---|---:|---:|---:|---:|---:|
| Asistensi nyata berizin | 30 menit | 20.000 / 5.000 | 0,5100 | 0,0040 | 0,5140 |
| Latihan AI, diasumsikan menggunakan transkripsi | 20 menit | 12.000 / 3.000 | 0,3400 | 0,0024 | 0,3424 |
| Analisis satu sesi | 0 menit tambahan | 8.000 / 2.000 | 0 | 0,0016 | 0,0016 |
| Satu CV PDF yang sudah berupa teks | 0 menit | 4.000 / 1.000 | 0 | 0,0008 | 0,0008 |
| **Jumlah komponen yang dicontohkan** | **50 menit** | **44.000 / 11.000** | **0,8500** | **0,0088** | **0,8588** |

Misalnya 100 pengguna semuanya mengikuti pola tersebut dalam sebulan: `100 × USD 0,8588 = USD 85,88` untuk komponen contoh saja. Satu analisis ulang tambahan dengan asumsi 8.000 input dan 2.000 output menambah USD 0,0016 bila data yang dibutuhkan tersedia secara sah.

| Skenario pemakaian | Pengali terhadap setiap komponen contoh | Biaya AI contoh per pengguna/bulan | 100 pengguna/bulan |
|---|---:|---:|---:|
| Rendah | 0,5× | USD 0,4294 | USD 42,94 |
| Dasar | 1× | USD 0,8588 | USD 85,88 |
| Tinggi | 2× | USD 1,7176 | USD 171,76 |

Pengali pecahan menyatakan **rata-rata populasi**; bukan setengah PDF untuk setiap orang. Skenario ini sengaja mengubah semua komponen secara proporsional, bukan proyeksi perilaku. Biaya suara keluaran AI, OCR, retensi, server, jaringan, keamanan, pengujian, cadangan, percobaan ulang, pajak dan operasional lain **belum dihitung**. Jika audio pewawancara dan kandidat diproses sebagai dua aliran terpisah, menit tertagih dapat lebih besar daripada durasi sesi; cek tagihan penyedia. Tidak ada kesimpulan total biaya, margin, atau harga jual dari angka parsial ini.

## 5. Rumus perencanaan dan pengendalian

- **Biaya AI sesi:** menit audio tertagih × tarif audio + jumlah token input/output tiap panggilan × tarif terkait + biaya suara/OCR bila digunakan. Pisahkan latihan dan wawancara nyata serta catat durasi dan banyak panggilan.
- **Biaya variabel bulanan:** jumlah biaya AI seluruh sesi + ekstraksi PDF + analisis ulang + penyimpanan, jaringan, layanan variabel, dan biaya transaksi bila kelak relevan. Tambahkan biaya tetap dan cadangan secara terpisah untuk mendapatkan kebutuhan anggaran keseluruhan.
- **Margin kontribusi:** `(pendapatan bersih − seluruh biaya variabel) ÷ pendapatan bersih`; hanya bermakna jika pendapatan bersih positif dan biaya variabel telah tercakup. Saat pembayaran ditunda, Pemilik Produk bertanggung jawab sebagai penyelenggara untuk membiayai penggunaan awal; besar anggaran masih terbuka.
- **Pemantauan yang diusulkan:** biaya per sesi dan per pengguna aktif, terpisah berdasarkan mode dan durasi; kemudian p50/p95 bila ada data memadai. Waspadai sesi panjang, pengulangan, lonjakan penggunaan, perubahan tarif, dan pertumbuhan data yang belum dihapus.
- **Batas pemakaian:** Pemilik Produk memilih gabungan batas jumlah sesi dan durasi dalam menit. Angka, periode, pembagian per mode, penghitungan, dan perilaku saat batas tercapai belum ditentukan. Batas dan pemberitahuan tidak boleh menyembunyikan kontrol berhenti atau menghapus data analitik sebagai jalan pintas penghematan.

### 5.1 Bahan membahas anggaran AI bulanan

Sebagai titik awal, kalikan jumlah pengguna yang aktif dalam sebulan dengan biaya contoh dasar USD 0,8588 per pengguna. Angka berikut hanya mencakup komponen AI pada bagian 4, menggunakan asumsi setiap pengguna memiliki pola tersebut; belum mencakup seluruh biaya layanan, variasi pemakaian, pajak, kurs, atau cadangan. Skenario utama menggunakan lima pengguna aktif per bulan sesuai PV-R69. Jumlah lain menunjukkan dampak asumsi volume terhadap biaya AI.

| Pengguna aktif per bulan (contoh) | Perhitungan | Biaya AI sebagian per bulan |
|---:|---:|---:|
| 10 | 10 × USD 0,8588 | USD 8,588 |
| 25 | 25 × USD 0,8588 | USD 21,47 |
| 50 | 50 × USD 0,8588 | USD 42,94 |
| 100 | 100 × USD 0,8588 | USD 85,88 |

Untuk menentukan anggaran, Pemilik Produk perlu memilih jumlah pengeluaran bulanan yang nyaman ditanggung. Contoh komponen lain, pajak, dan cadangan tersedia pada bagian 5.2. Kurs contoh dan persentase cadangan di sana bukan keputusan yang disetujui; konversikan dengan kurs aktual saat penganggaran dan periksa kembali harga penyedia.

### 5.2 Arsip PV-R13 — Contoh rincian bulanan untuk 10 pengguna awal

Skenario berikut dibuat untuk diskusi, menggunakan harga resmi yang diakses pada **4 Desember 2026**. Ini contoh sebelumnya; **bagian 5.3 menambahkan komponen yang diminta kemudian dan menjadi contoh anggaran yang lebih lengkap**. Penyedia, spesifikasi server, tambahan penyimpanan, backup, suara sintetis, dan cadangan ini adalah **asumsi ilustrasi**, bukan pilihan arsitektur, keputusan fitur, pembelian, tagihan, atau anggaran yang sudah disetujui. Setiap pengguna diasumsikan mengikuti pola dasar bagian 4; 10 orang per bulan bukan kuota teknis aplikasi.

| Komponen | Dasar perhitungan contoh | USD/bulan |
|---|---|---:|
| AI dasar: transkripsi dan teks | 10 × USD 0,8588 = USD 8,588; dibulatkan untuk perhitungan berikutnya | 8,59 |
| Server | Contoh DigitalOcean Basic 1 vCPU, 1 GiB RAM, 25 GiB SSD dan 1.000 GiB transfer; tarif bulanan USD 6. Penyediaan satu bulan penuh diasumsikan. Kapasitas aktual perlu diuji | 6,00 |
| Penyimpanan tambahan | Volume Standard 10 GiB × USD 0,10/GiB/bulan; ini **tambahan** terhadap SSD 25 GiB yang sudah termasuk server | 1,00 |
| Cadangan data | Backup mingguan server 20% × USD 6 = USD 1,20, ditambah contoh satu snapshot volume berukuran tertagih 10 GiB × USD 0,06/GiB = USD 0,60 | 1,80 |
| Suara keluaran AI, bila latihan menggunakan suara | Contoh Google Standard: 10 pengguna × 10.000 karakter = 100.000 karakter; hitung USD 4/juta untuk semua karakter sebagai asumsi konservatif, tanpa memperhitungkan kuota gratis | 0,40 |
| **Subtotal sebelum pajak** | 8,59 + 6,00 + 1,00 + 1,80 + 0,40 | **17,79** |
| Estimasi pajak | Ilustrasi 11% × USD 17,79; anggap semua komponen terkena PPN efektif dan harga belum termasuk pajak | 1,96 |
| **Subtotal setelah asumsi pajak** | 17,79 + 1,96 | **19,75** |
| Dana cadangan biaya | Contoh 20% × USD 19,75 untuk perubahan pemakaian dan harga; ini **dana**, bukan biaya backup data | 3,95 |
| **Total contoh dengan dana cadangan** | 19,75 + 3,95 | **23,70** |

Nilai dibulatkan ke dua desimal pada setiap baris. Sebagai gambaran semata, **jika** 1 USD = Rp16.000, total USD 23,70 setara **Rp379.200/bulan**. Angka kurs ini bukan kurs aktual atau kurs yang disetujui; tagihan rupiah, konversi bank, dan pajak harus diperiksa saat pembayaran. Dana cadangan 20% adalah usulan ilustratif, bukan batas tagihan atau jaminan cukup.

**Sumber dan batas perhitungan:**

- [Harga DigitalOcean Droplet](https://www.digitalocean.com/pricing/droplets) menunjukkan paket contoh dan backup mingguan 20%. Harga [volume Standard](https://docs.digitalocean.com/products/volumes/details/pricing/) adalah USD 0,10/GiB/bulan dan [snapshot volume](https://www.digitalocean.com/pricing/volumes) USD 0,06/GiB/bulan. Volume/snapshot terpisah dari backup Droplet; jumlah dan ukuran snapshot aktual memengaruhi biaya. Spesifikasi contoh belum diuji untuk beban dan kebutuhan keamanan GoTalk. Rincian pemulihan, retensi backup dan penghapusan perlu dirancang sesuai keputusan pengguna.
- [Harga Google Cloud Text-to-Speech](https://cloud.google.com/text-to-speech/pricing) mencantumkan suara Standard gratis hingga 4 juta karakter dan USD 4/juta karakter setelah batas gratis, dengan akun penagihan. Contoh menganggarkan semua 100.000 karakter pada tarif berbayar tanpa mengasumsikan kuota gratis tersedia; biaya aktual dapat lebih rendah, termasuk nol, bila kuota masih tersedia. [Suara Standard Indonesia](https://docs.cloud.google.com/text-to-speech/docs/list-voices-and-types?hl=id) tersedia; mutu suara dan kebutuhan fitur belum diputuskan. Suara keluaran ini terpisah dari transkripsi audio pengguna yang sudah masuk AI dasar; bukan suara otomatis pada wawancara nyata.
- [DJP menjelaskan pajak digital](https://www.pajak.go.id/id/tentang-pajak/digital) dengan tarif 12% dan dasar pengenaan 11/12 untuk transaksi yang berlaku, menghasilkan ilustrasi efektif 11%. Penerapan aktual, pemungut, jenis transaksi, dan apakah harga sudah termasuk pajak perlu dicek per penyedia/invoice; tidak semua komponen pasti dikenai pajak dengan cara yang sama. Baris pajak adalah asumsi perencanaan, bukan kepastian pajak atau nasihat perpajakan.
- Contoh bagian 5.2 tidak memasukkan layanan database terkelola, email, domain, OCR PDF, biaya jaringan melampaui jatah, biaya kartu/kurs, layanan keamanan tambahan, tenaga kerja, dukungan, atau pajak/biaya lain. Rincian tambahan dibahas pada bagian 5.3. Biaya dapat naik bila durasi tertagih lebih panjang, data makin besar, kapasitas server kurang, atau ada beberapa aliran audio. Estimasi bukan batas pengeluaran maksimum.

### 5.3 Arsip PV-R14 — Estimasi diperluas: domain, email, OCR, kurs, tenaga kerja, dan keamanan

Perhitungan ini diminta Pemilik Produk melalui PV-R14 pada **5 Desember 2026**, untuk 10 pengguna awal per bulan. Harga tambahan bersumber dari laman resmi yang diakses pada tanggal tersebut; komponen awal memakai asumsi dan harga bertanggal 4 Desember pada bagian 5.2 dan harus diperiksa ulang sebelum pengadaan. Semua penyedia dan penggunaan berikut adalah **contoh perencanaan**, bukan keputusan pembelian, pilihan teknis, fitur yang disetujui, atau kepastian tagihan. USD 0,98 untuk domain adalah pembulatan USD 11,81 ÷ 12; tagihan domain dan email dibayar tahunan.

| Komponen | Asumsi dan perhitungan | USD/bulan |
|---|---|---:|
| AI dasar, server, volume, backup data, dan contoh suara | Subtotal sebelum pajak dari bagian 5.2; tidak menambahkan lagi pajak dan cadangan sebelumnya | 17,79 |
| Domain `.com` nonpremium | Contoh Porkbun USD 11,81 per tahun, termasuk contoh biaya registri, dibagi 12 | 0,98 |
| Email domain sendiri | Satu kotak surat penyelenggara, contoh Zoho Mail Lite USD 1/pengguna/bulan ditagih USD 12 setahun; bukan 10 kotak surat pengguna aplikasi | 1,00 |
| OCR PDF pindai | Skenario 10 PDF × 2 halaman = 20 halaman × USD 1,50/1.000 halaman; dihitung berbayar meskipun mungkin ada kuota gratis. Ekstraksi teks AI pada bagian 4 tetap dihitung sekali | 0,03 |
| Keamanan tambahan | Contoh Cloudflare Pro untuk satu domain, ditagih bulanan USD 25; fitur keamanan untuk trafik yang melewati layanan tersebut | 25,00 |
| **Subtotal layanan sebelum pajak** | 17,79 + 0,98 + 1,00 + 0,03 + 25,00 | **44,80** |
| Asumsi pajak | 11% × USD 44,80; asumsi seluruh layanan kena pajak dan belum termasuk pajak | 4,93 |
| **Subtotal layanan sesudah pajak** | 44,80 + 4,93 | **49,73** |
| Asumsi biaya kartu/kurs bank | Contoh tambahan 3% × USD 49,73 untuk pembayaran berdenominasi asing | 1,49 |
| **Subtotal setelah pajak dan biaya kartu/kurs** | 49,73 + 1,49 | **51,22** |
| Dana cadangan | Contoh 20% × USD 51,22; tidak termasuk biaya tenaga kerja | 10,24 |
| **Total contoh layanan + dana cadangan** | 51,22 + 10,24 | **61,46** |

Nilai dibulatkan dua desimal pada setiap baris. Dengan kurs **ilustratif** USD 1 = Rp16.000, total tersebut sekitar **Rp983.360/bulan**. Ini rata-rata anggaran berbasis biaya tahunan yang diratakan dan tidak menjamin tagihan bulan tertentu atau mencakup semua biaya. Kurs dan tambahan 3% bukan tarif bank aktual; spread bisa sudah tercermin dalam kurs bank sehingga jangan menghitungnya dua kali. Periksa kurs dan biaya kartu yang benar, termasuk biaya tetap per transaksi bila ada.

**Tenaga kerja dihitung terpisah:** contoh 4 jam per bulan × Rp50.000/jam = **Rp200.000/bulan**. Ini asumsi, bukan tarif pasar, janji gaji, ataupun perkiraan lengkap pembangunan awal. Jika pekerjaan dikerjakan sendiri tanpa upah, Rp200.000 menggambarkan nilai waktu yang belum menjadi arus kas keluar. Jika dibayar ke orang lain, jumlah sesuai kesepakatan menjadi pengeluaran; pajak jasa dan biaya perekrutan belum dihitung. Contoh biaya layanan + dana cadangan + nilai waktu adalah **Rp1.183.360/bulan**, berdasarkan kurs ilustratif di atas. Jangan menambahkan biaya tenaga kerja dua kali jika sudah dimasukkan di pengeluaran lain.

**Pembayaran tahunan:** domain USD 11,81 + satu email USD 12 = **USD 23,81 dibayar di muka** sebelum pajak/biaya kartu, bila kedua contoh dipakai. Tabel membagi nilai tahunannya menjadi USD 0,98 + USD 1,00 per bulan, sehingga kas yang dibutuhkan pada bulan pembayaran tahunan lebih tinggi daripada rata-rata bulanan. Bila keduanya ditagih pada bulan yang sama, dengan pajak 11% dan biaya kartu 3% pada keduanya serta dana cadangan bulanan tetap USD 10,24, contoh kas bulan itu sekitar `61,46 + ((23,81 − 1,98) × 1,11 × 1,03) = USD 86,42`, atau sekitar Rp1.382.720 pada kurs ilustratif, sebelum nilai tenaga kerja. Ini memakai pembulatan dan tidak memperhitungkan biaya tetap per transaksi; tagihan aktual dapat berbeda. Jangan menambahkan seluruh USD 23,81 lagi ke rata-rata tahunan.

**Penjelasan dan sumber:**

- [Porkbun](https://porkbun.com/products/domains/com) mencantumkan contoh `.com` nonpremium USD 11,81 untuk registrasi dan perpanjangan tahunan. Ketersediaan nama, harga premium, pajak dan perubahan harga belum diperiksa. [Zoho Mail](https://www.zoho.com/mail/compare/overview.html) mencantumkan harga awal USD 1 per pengguna per bulan dengan pembayaran tahunan. Ketersediaan lokal, pajak, dan harga aktual perlu dicek sebelum pembelian; ini email penyelenggara, bukan layanan pengiriman email transaksi aplikasi.
- [Google Cloud Vision](https://cloud.google.com/vision/pricing) menghitung PDF per halaman, dengan 1.000 unit awal per bulan gratis lalu USD 1,50/1.000 unit untuk lapisan harga contoh; [Bahasa Indonesia didukung](https://docs.cloud.google.com/vision/docs/languages?hl=id). Anggaran menghitung semua 20 halaman seolah berbayar, sehingga biaya OCR murni bisa USD 0 jika kuota gratis tersedia. OCR PDF dapat memerlukan [Cloud Storage](https://docs.cloud.google.com/vision/docs/pdf), yang biaya, retensi, transfer, akses dan penghapusannya belum dihitung. Dukungan PDF pindai dan penyedia OCR **belum diputuskan**; OCR membutuhkan pemrosesan data kandidat yang sah dan hasilnya tetap dikonfirmasi pengguna.
- [Cloudflare Pro](https://www.cloudflare.com/plans/) tercantum USD 25/bulan pada pembayaran bulanan, atau USD 20/bulan jika ditagih tahunan; contoh memakai biaya bulanan. [Cloudflare Free Managed Ruleset](https://developers.cloudflare.com/waf/managed-rules/) juga tersedia di paket gratis dengan cakupan berbeda. Sebagai perbandingan saja, jika seluruh asumsi lain tetap sama tetapi keamanan Pro diganti Free USD 0, hasil perhitungan ulang pajak, biaya kartu dan cadangan menjadi **USD 27,17/bulan** atau sekitar Rp434.720 pada kurs ilustratif; tambah nilai tenaga kerja ilustratif Rp200.000 menjadi Rp634.720. Paket apa pun tidak menggantikan pengamanan server, akses, rahasia, dan data; kecukupan keamanan harus ditinjau sebelum pemrosesan data nyata.
- Asumsi pajak 11% tetap mengikuti batas penjelasan bagian 5.2 dan tidak memastikan seluruh tagihan dipungut dengan tarif atau mekanisme yang sama. Dana cadangan 20%, kurs Rp16.000/USD, biaya kartu 3%, nilai waktu 4 jam, dan Rp50.000/jam adalah **asumsi yang belum disetujui**. Variasi kurs, biaya kartu aktual, jumlah pengguna/sesi, pemakaian, pajak, dan biaya lain dapat mengubah hasil.
- Biaya yang belum dicakup antara lain pembangunan awal, database terkelola, Cloud Storage OCR, email transaksi, layanan audit keamanan, jaringan di atas kuota, dukungan, biaya tetap transaksi dan pajak jasa tenaga kerja. Biaya pemrosesan suara dan OCR tidak otomatis sama dengan kebutuhan penyimpanan audio atau CV permanen.

### 5.4 Simulasi biaya untuk lima pengguna aktif per bulan

Jika lima pengguna aktif memakai pola dasar bagian 4 pada bulan yang sama, volume ilustratifnya adalah 150 menit asistensi, 100 menit latihan, 5 analisis, dan 5 PDF. Perhitungan memakai tarif ilustratif bagian 5.2–5.3, dibulatkan per baris dalam USD. Biaya tetap dipertahankan untuk kedua skenario.

| Komponen per bulan | Keamanan gratis (USD) | Keamanan Pro (USD) |
|---|---:|---:|
| AI dasar (5 × 0,8588) | 4,29 | 4,29 |
| Suara latihan (50.000 karakter) | 0,20 | 0,20 |
| OCR (10 halaman × 0,0015) | 0,02 | 0,02 |
| Server, volume, backup (6 + 1 + 1,80) | 8,80 | 8,80 |
| Domain dan satu email (0,98 + 1) | 1,98 | 1,98 |
| Layanan keamanan | 0,00 | 25,00 |
| Subtotal | 15,29 | 40,29 |
| Asumsi pajak 11% | 1,68 | 4,43 |
| Biaya kartu 3% setelah pajak | 0,51 | 1,34 |
| Cadangan 20% setelah biaya kartu | 3,50 | 9,21 |
| **Total layanan dan cadangan** | **20,98** | **55,27** |

Pada kurs ilustratif Rp16.000/USD, total masing-masing **Rp335.680** dan **Rp884.320** per bulan. Nilai waktu ilustratif Rp200.000 dihitung terpisah. Domain dan email diratakan per bulan meski ditagih tahunan. Tarif dan pilihan layanan pada simulasi tetap bersifat ilustratif. Batas kas uji coba tercantum pada bagian 5.5.

### 5.5 Anggaran tunai uji coba (PV-R16)

Penyelenggara menetapkan batas pengeluaran tunai pilot gratis Rp500.000 per bulan. Seluruh pekerjaan ditangani sendiri dengan biaya tenaga kerja tunai Rp0. GoTalk direncanakan menggunakan domain sendiri dan email yang sudah dimiliki. Pembayaran domain tahunan diperhitungkan penuh pada bulan pembelian.

Pada setiap permintaan sesi gratis baru, jumlahkan biaya yang sudah terpakai, perkiraan biaya tersisa untuk menyelesaikan sesi aktif, dan perkiraan biaya sesi yang diminta. Jika totalnya melampaui Rp500.000 pada bulan berjalan, tunda sesi baru dan tampilkan “Sesi gratis sementara tidak tersedia”. Pendaftaran umum tetap terbuka, sesi aktif dapat diselesaikan, dan kuota yang belum dipakai tetap tersedia. Sesi dapat dimulai ketika pemeriksaan ulang menunjukkan anggaran mencukupi dan pengguna masih memiliki kuota. Lihat PRD-10 dan PV-R50–PV-R52.

Dengan asumsi ilustratif bagian 5.4 untuk opsi keamanan gratis, biaya email tambahan USD 0 dan domain USD 11,81 per tahun, kebutuhan rata-rata sekitar Rp314.000 per bulan termasuk cadangan. Pada bulan pembelian domain, perkiraan arus kas keluar sekitar Rp459.000 sebelum cadangan, menyisakan sekitar Rp41.000. Kurs, cadangan, harga domain, dan pilihan penyedia tetap asumsi simulasi.

## 6. Alternatif model bisnis untuk ditinjau

Setelah uji coba gratis, harga yang disetujui untuk diuji adalah Rp50.000 sekali bayar untuk satu sesi asistensi wawancara berizin hingga 30 menit. Kemauan membayar belum tervalidasi. Langganan bulanan tetap menjadi prioritas pengujian. Paket bulanan mencakup 2 sesi wawancara berizin hingga 60 menit per sesi dan 4 sesi latihan dengan total 80 menit. Batas mingguan kuota bawaan adalah 2 sesi per mode, dihitung terpisah. Pelanggan dapat membeli 1 sesi wawancara tambahan hingga 60 menit seharga Rp65.000 dan langsung menggunakannya pada minggu yang sama meski kedua sesi wawancara bawaan sudah terpakai. Setelah uji coba gratis, pengguna bebas membeli satu sesi wawancara hingga 30 menit seharga Rp50.000 (satu kali pembelian per akun) atau langsung berlangganan. Promo Rp75.000 berlaku sekali per akun pada bulan pertama langganan, termasuk bagi pengguna yang sebelumnya membeli sesi Rp50.000. Jika dilanjutkan, harga normal mulai bulan kedua adalah Rp100.000 per bulan.

1 Month Pass menggantikan usulan paket tahunan. Pass khusus wawancara berizin ini dibayar sekali untuk 30 hari, dengan jumlah sesi tanpa batas, maksimal 60 menit per sesi, dan tanpa batas dua wawancara per minggu. PV-R22 menetapkan harga uji 1 Month Pass sebesar Rp249.000 sekali bayar untuk 30 hari. Jika pelanggan tidak memiliki pass aktif, masa aktif dimulai saat pembayaran berhasil dan berakhir tepat 30 hari (720 jam) kemudian. (PV-R23) Penjualan awal 1 Month Pass dibatasi maksimal 5 pembeli (PV-R24). Sesi wawancara yang dimulai sebelum 1 Month Pass kedaluwarsa boleh dilanjutkan hingga batas 60 menit total, dihitung sejak sesi dimulai. Sesi baru hanya dapat dimulai selama pass masih aktif. (PV-R25) Paket bulanan reguler dengan latihan tetap tersedia pada harga uji Rp75.000 untuk bulan pertama dan Rp100.000 per bulan berikutnya.

Pelanggan boleh membeli 1 Month Pass lagi setelah pass habis atau lebih awal. Pembayaran yang berhasil setelah pass habis memulai masa aktif baru selama 30 hari. Pembelian lebih awal menambahkan 30 hari mulai dari akhir masa aktif yang sudah dibayar. Perpanjangan otomatis melalui pembayaran debit merupakan opsi pengembangan. (PV-R26)

Penjualan 1 Month Pass kepada pembeli keenam baru dapat dibuka setelah evaluasi 30 hari pertama masing-masing dari lima pembeli awal selesai. Evaluasi mencatat menit audio tertagih, biaya AI aktual dan biaya pembayaran per pembeli, serta pembelian ulang pada harga Rp249.000. Pembelian awal untuk perpanjangan dihitung sebagai pembelian ulang dan tidak menggeser periode evaluasi. (PV-R27)

Setelah evaluasi lima pembeli pertama, GoTalk hanya dapat melanjutkan penjualan 1 Month Pass secara terbatas jika rata-rata pendapatan per pembeli setelah biaya pembayaran setidaknya sama dengan rata-rata biaya AI aktual per pembeli pada periode awal. Jika pendapatan tersebut lebih rendah, tahan penjualan baru dan tinjau harga berdasarkan menit audio tertagih. Tinjau juga biaya tertinggi per pembeli dan catat pembelian ulang sebagai sinyal minat. Ambang ini mengukur cakupan biaya langsung. Penilaian keuntungan keseluruhan juga mencakup server dan operasional. (PV-R28)

Jika evaluasi gelombang pertama memenuhi ambang PV-R28, gelombang kedua menargetkan total 10 pengguna aktif 1 Month Pass, termasuk pelanggan lama yang memperpanjang dan pembeli baru, tanpa kuota terpisah untuk pembeli baru. Angka 10 adalah target partisipasi. (PV-R29)

Untuk gelombang berbayar pertama 1 Month Pass, penyelenggara menyediakan dana tambahan pribadi maksimal Rp500.000 di luar pendapatan penjualan pass. Batas ini berlaku untuk gelombang pertama dan terpisah dari anggaran bulanan uji coba gratis. (PV-R30)

Rp500.000 adalah batas dana pribadi tambahan yang disiapkan untuk gelombang berbayar pertama 1 Month Pass. Penyelenggara dapat meninjau ulang jumlah tersebut jika proyeksi biaya pemenuhan pass aktif lebih tinggi. Setiap tambahan dana memerlukan keputusan penyelenggara. (PV-R31)

Jika proyeksi biaya gelombang berbayar pertama melampaui pendapatan penjualan pass ditambah dana pribadi awal Rp500.000, GoTalk menahan pembelian baru dan perpanjangan sementara. Akses yang sudah dibayar tetap berlaku sesuai ketentuan pass. Penjualan dan perpanjangan dapat dibuka kembali setelah penyelenggara menilai dana untuk memenuhi akses pelanggan cukup. Penjualan kepada pembeli keenam juga mengikuti PV-R27 dan PV-R28. (PV-R32)

Pada asumsi bagian 4, biaya AI dasar untuk 4, 8, dan 12 sesi penuh berturut-turut sekitar Rp65.792, Rp131.584, dan Rp197.376. Angka ini hanya mencakup AI wawancara dan menjadi dasar evaluasi harga uji. Pada 12 sesi penuh tersisa Rp51.624 sebelum biaya lain. Pada 16 sesi penuh biaya AI melampaui harga uji sebesar Rp14.168.

Pembayaran, checkout, dan penagihan ditunda dari MVP sesuai PV-R08. Perbandingan ini membahas arah **sesudahnya**, bukan instruksi membangun sistem pembayaran. Harga dan kemauan membayar belum tervalidasi; model B2C tetap menjadi acuan.

| Alternatif | Cara kerja | Kelebihan | Hal yang perlu diuji |
|---|---|---|---|
| Gratis terbatas, kemudian paket berbayar | Pengguna mencoba dengan batas; paket lanjutan memberi kapasitas tambahan | Kesempatan mencoba sebelum membayar | Biaya pengguna gratis, batas adil, kemudahan memahami paket dan konversi |
| Paket sekali beli / kredit sesi | Pembelian memberi sejumlah sesi atau menit selama masa berlaku yang ditentukan | Bisa cocok bagi pencarian kerja yang tidak rutin | Satuan dan masa berlaku, biaya sesi panjang, sisa kredit dan kepercayaan pengguna |
| Langganan berkala | Bayar per periode dengan batas pemakaian yang jelas | Potensi pemasukan berulang | Kebutuhan pengguna mungkin tidak aktif setiap bulan; risiko pengguna berhenti dan penggunaan tinggi |

**Arah yang dipilih:** Pemilik Produk bertanggung jawab membiayai penggunaan awal dan memprioritaskan **langganan bulanan** sebagai model bisnis untuk diuji setelah aplikasi tersedia. Harga, isi paket, waktu penerapan, kemampuan dan kemauan membayar, serta kelayakan ekonomi belum ditetapkan atau divalidasi. Pembayaran tetap ditunda dari MVP; alternatif lain tetap menjadi bahan pembanding, bukan prioritas yang dipilih.

## 7. Keputusan dan pertanyaan untuk Pemilik Produk

| ID | Pertanyaan | Keputusan atau hal yang masih perlu dibahas | Status |
|---|---|---|---|
| COST-D01 | Bagaimana membiayai penggunaan sebelum pembayaran tersedia? | Pemilik Produk bertanggung jawab sebagai penyelenggara untuk biaya penggunaan awal sesuai batas COST-D02 | Disetujui — 2026-12-04, PV-R12 |
| COST-D02 | Berapa batas pengeluaran tunai bulanan untuk uji coba? | Penyelenggara menetapkan batas pengeluaran tunai pilot gratis Rp500.000 per bulan. Seluruh pekerjaan ditangani sendiri dengan biaya tenaga kerja tunai Rp0. GoTalk direncanakan menggunakan domain sendiri dan email yang sudah dimiliki. Pembayaran domain tahunan diperhitungkan penuh pada bulan pembelian. Lima pengguna aktif per bulan digunakan pada simulasi. Pemeriksaan sesi baru mengikuti PRD-10 dan bagian 5.5. | Disetujui melalui PV-R16 dan diselaraskan melalui PV-R69. Kendali sesi mengikuti PV-R50–PV-R52. |
| COST-D03 | Bagaimana membatasi pemakaian saat uji coba? | Pilot memakai pendaftaran umum. Setelah email terverifikasi, akun memperoleh satu jatah wawancara langsung berizin maksimal 30 menit dan hingga dua latihan dengan total 20 menit. Kuota diberikan sekali dan berlaku sampai habis. Pengguna dapat melihat sisa sesi dan menit. Jatah sesi terpakai saat asistensi atau latihan berhasil dimulai. Saat batas menit wawancara tercapai, asistensi berhenti dan panggilan tetap berjalan. Penghitungan menit dan penyambungan ulang mengikuti PRD-09. | Disetujui melalui PV-R17 dan diselaraskan melalui PV-R69. Ketentuan akun dan kuota mengikuti PV-R48, PV-R49, PV-R53–PV-R59, dan PV-R61. |
| COST-D04 | Model dan harga apa yang akan diuji? | Setelah uji coba gratis, harga yang disetujui untuk diuji adalah Rp50.000 sekali bayar untuk satu sesi asistensi wawancara berizin hingga 30 menit. Kemauan membayar belum tervalidasi. Langganan bulanan tetap menjadi prioritas pengujian. Paket bulanan mencakup 2 sesi wawancara berizin hingga 60 menit per sesi dan 4 sesi latihan dengan total 80 menit. Batas mingguan kuota bawaan adalah 2 sesi per mode, dihitung terpisah. Pelanggan dapat membeli 1 sesi wawancara tambahan hingga 60 menit seharga Rp65.000 dan langsung menggunakannya pada minggu yang sama meski kedua sesi wawancara bawaan sudah terpakai. Setelah uji coba gratis, pengguna bebas membeli satu sesi wawancara hingga 30 menit seharga Rp50.000 (satu kali pembelian per akun) atau langsung berlangganan. Promo Rp75.000 berlaku sekali per akun pada bulan pertama langganan, termasuk bagi pengguna yang sebelumnya membeli sesi Rp50.000. Jika dilanjutkan, harga normal mulai bulan kedua adalah Rp100.000 per bulan. | Prioritas bulanan: PV-R12. Harga uji per sesi: PV-R18. Kuota dan sesi tambahan: PV-R19. Harga langganan dan promo: PV-R20. 1 Month Pass: PV-R21, harga uji Rp249.000 per 30 hari melalui PV-R22. Masa aktif mengikuti PV-R23. Maksimal 5 pembeli pada penjualan awal (PV-R24). Sesi berjalan mengikuti PV-R25. Pembelian ulang mengikuti PV-R26. Pembukaan penjualan setelah lima pembeli mengikuti PV-R27 dan PV-R28. Target gelombang kedua mengikuti PV-R29. Batas dana tambahan mengikuti PV-R30 dan PV-R31. Penahanan penjualan mengikuti PV-R32. |
| COST-D05 | Berapa gambaran pemakaian untuk menghitung anggaran? | Asumsi 30 menit asistensi, 20 menit latihan, satu analisis dan satu PDF per pengguna/bulan sesuai sebagai dasar contoh; bukan kuota maupun bukti pemakaian aktual | Asumsi dasar disetujui — 2026-12-04, PV-R12 |

Keputusan dapat direvisi atau ditolak per ID. Penyedia AI, fitur suara latihan, rubrik, dan metode penyimpanan belum dipilih. PV-R33 mencatat persetujuan dan penutupan P01-04. PV-R69 mencatat penyelarasan aturan pilot dengan PRD Master saat P01-08.

## 8. Risiko dan tindak lanjut

| Risiko | Dampak dan tindak lanjut yang perlu direncanakan |
|---|---|
| Sesi panjang atau pemakaian melebihi asumsi | Bandingkan volume aktual dengan biaya per mode dan jalankan pemeriksaan anggaran sebelum sesi gratis baru sesuai PRD-10 |
| Biaya yang belum masuk simulasi | Lengkapi estimasi infrastruktur, penyimpanan jangka panjang, suara, OCR, pajak, kurs, dan operasional sebelum pengadaan |
| Data analitik bertambah sampai dihapus | Perkirakan penyimpanan, cadangan, akses dan penghapusan sesuai retensi yang telah disetujui; jangan menyamakan retensi jawaban dengan analitik |
| Mutu atau keterlambatan layanan | Uji bahasa, ketepatan, latensi, kegagalan, dan harga dengan skenario sah setelah implementasi tersedia |
| Model bisnis dan kebutuhan pengguna belum terbukti | Lakukan riset setelah aplikasi tersedia sesuai rencana P01-02; bedakan minat dan transaksi aktual, lalu tinjau ulang harga serta asumsi |
| Data kandidat diproses pihak ketiga | Tinjau data minimum, syarat layanan, kontrol akses, otorisasi, dan penghapusan sebelum memilih layanan |

Masukan P01-05: risiko biaya, kualitas, privasi, retensi, dan ketergantungan penyedia. Masukan P01-06: definisi batas pemakaian, cara pemberitahuan, pengukuran, dan penghapusan. Masukan P01-07: urutan pengujian biaya dan model bisnis setelah aplikasi tersedia. Tidak satu pun tahap lanjutan otomatis dimulai oleh dokumen ini.

## 9. Kriteria penyelesaian dokumentasi

- [x] Cakupan biaya MVP, sumber resmi, rumus, asumsi contoh, dan biaya yang belum diketahui dicatat.
- [x] Model bisnis alternatif dan keputusan terbuka disajikan untuk peninjauan.
- [x] Pemilik Produk meninjau dan memberikan keputusan atas pertanyaan yang relevan.
- [x] Pemilik Produk menyetujui P01-04 dan menutup tugas melalui PV-R33. Penyelarasan aturan pilot disetujui melalui PV-R69.

## 10. Riwayat perubahan

| Versi | Tanggal | Perubahan | Status |
|---|---|---|---|
| 0.1.0 | 2026-12-04 | Mulai P01-04 melalui PV-R11; susun draf biaya, skenario ilustratif, pilihan bisnis, risiko, dan keputusan terbuka | Draf |
| 0.2.0 | 2026-12-04 | Catat jawaban Pemilik Produk melalui PV-R12: pendanaan penyelenggara, gabungan batas sesi dan menit, prioritas langganan bulanan, serta asumsi pemakaian dasar; siapkan contoh pembahasan anggaran yang masih terbuka | Draf |
| 0.3.0 | 2026-12-04 | Catat 10 pengguna awal per bulan melalui PV-R13 dan tambahkan contoh rincian server, penyimpanan, backup, suara, pajak, kurs ilustratif dan dana cadangan; nominal anggaran tetap terbuka | Draf |
| 0.4.0 | 2026-12-05 | Tambahkan contoh domain, email, OCR, biaya kartu/kurs, nilai tenaga kerja, dan keamanan melalui PV-R14; anggaran dan pilihan teknis tetap terbuka | Draf |
| 0.5.0 | 2026-12-05 | PV-R15 memperbarui skala uji coba dan simulasi bagian 5.4. COST-D02 tetap terbuka. | Draf |
| 0.6.0 | 2026-12-05 | Catat persetujuan COST-D02 melalui PV-R16 dan arus kas bulan pembelian domain. | Draf |
| 0.7.0 | 2026-12-05 | PV-R17 menetapkan kuota sesi dan menit uji coba serta perilaku saat batas tercapai. | Draf |
| 0.8.0 | 2026-12-05 | PV-R18 menetapkan harga uji sekali bayar setelah uji coba gratis. | Draf |
| 0.9.0 | 2026-12-05 | PV-R19 menetapkan isi paket bulanan dan aturan sesi tambahan. | Draf |
| 0.10.0 | 2026-12-05 | PV-R20 menetapkan harga uji langganan dan kelayakan promo setelah pembelian sesi satuan. | Draf |
| 0.11.0 | 2026-12-05 | PV-R21 mengganti usulan tahunan dengan 1 Month Pass. | Draf |
| 0.12.0 | 2026-12-05 | PV-R22 menetapkan harga uji 1 Month Pass. | Draf |
| 0.13.0 | 2026-12-05 | PV-R23 menetapkan awal dan akhir masa aktif pass. | Draf |
| 0.14.0 | 2026-12-05 | PV-R24 menetapkan batas pembeli penjualan awal. | Draf |
| 0.15.0 | 2026-12-05 | PV-R25 menetapkan aturan sesi saat pass kedaluwarsa. | Draf |
| 0.16.0 | 2026-12-05 | PV-R26 menetapkan aturan pembelian ulang pass. | Draf |
| 0.17.0 | 2026-12-06 | PV-R27 menetapkan evaluasi sebelum penjualan kepada pembeli keenam. | Draf |
| 0.18.0 | 2026-12-06 | PV-R28 menetapkan ambang biaya AI untuk penjualan lanjutan. | Draf |
| 0.19.0 | 2026-12-06 | Catat target 10 pengguna aktif pada gelombang kedua melalui PV-R29. | Draf |
| 0.20.0 | 2026-12-06 | Catat batas dana tambahan gelombang berbayar pertama melalui PV-R30. | Draf |
| 0.21.0 | 2026-12-06 | PV-R31 memperjelas bahwa batas dana tambahan dapat ditinjau ulang. | Draf |
| 0.22.0 | 2026-12-06 | PV-R32 menetapkan penahanan pembelian saat proyeksi biaya melampaui dana tersedia. | Draf |
| 1.0.0 | 2026-12-06 | Tutup P01-04 melalui PV-R33 dan mulai P01-05. | Disetujui |
| 1.1.0 | 2026-12-07 | Selaraskan skenario biaya, pendaftaran umum, kuota gratis, dan kendali anggaran pilot dengan PRD Master melalui PV-R69. | Disetujui |
