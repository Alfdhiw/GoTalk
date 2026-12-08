---
document_id: GOTALK-P01-02
title: Analisis Pasar & Pesaing — GoTalk
version: 1.1.7
status: Disetujui
task_status: Selesai
completed_at: 2026-12-03
phase: P01 — Perencanaan Produk
owner: Pemilik Produk
created_at: 2026-12-03
updated_at: 2026-12-08
language: id
approved_at: 2026-12-08
approved_by: Pemilik Produk
research_as_of: 2026-12-03
dependencies:
  - Product-Vision.md
  - supporting/product-vision/Decision-Register.md
  - supporting/product-vision/Assumption-Register.md
---

# Analisis Pasar & Pesaing — GoTalk

## 1. Tujuan dan status pekerjaan

P01-02 merangkum konteks pasar, pemetaan pesaing, dan rencana validasi untuk arah produk yang sudah disetujui pada P01-01. Temuan riset publik disetujui melalui PV-R04 dan P01-02 **Selesai** pada 3 Desember 2026. Versi 1.1.7 mencatat arah platform dan rencana validasi yang diselaraskan melalui PV-R71. Penyelarasan urutan validasi dicatat melalui PV-R05 dalam [Log Peninjauan](supporting/product-vision/Review-Log.md); dimulainya P01-03 dicatat pada PV-R06 dan pembaruan referensi keputusan cakupannya pada PV-R07–PV-R10. Riwayat dimulainya P01-02 tetap pada PV-R03.

Riset awal dilakukan pada sumber publik per 3 Desember 2026. Belum ada wawancara calon pengguna, survei, transaksi uji, atau pengujian produk pesaing. Temuan awal tidak mengubah PV-D01–PV-D10 secara otomatis.

Penutupan menerima hasil riset publik beserta keterbatasan buktinya. Riset langsung ditunda sampai aplikasi tersedia, dengan responden lulusan baru perguruan tinggi di Indonesia yang belum pernah mengikuti wawancara kerja sama sekali. Persetujuan dokumen bukan bukti validasi 16 hipotesis pengguna.

## 2. Latar belakang dan cakupan

Acuan produk adalah [Visi Produk](Product-Vision.md) dan [Daftar Keputusan](supporting/product-vision/Decision-Register.md): Copilot Wawancara AI, asistensi langsung berwenang dengan persiapan dasar, lulusan baru / pencari kerja awal karier di Indonesia, Bahasa Indonesia dan Inggris, web-first dengan latihan dan Google Meet sebagai cakupan awal, dan B2C.

Cakupan awal riset:

- Kebutuhan, frekuensi wawancara, cara persiapan, dan alternatif yang digunakan calon pengguna.
- Produk pesaing untuk asistensi langsung dan substitusi untuk latihan/persiapan.
- Klaim personalisasi, bahasa, platform, model pembayaran, dan bukti harga yang dapat dibaca.
- Kesenjangan bukti yang harus tetap terlihat saat penetapan cakupan MVP, dengan riset langsung dilaksanakan setelah aplikasi tersedia sesuai PV-R04.

Arsitektur, pemilihan model AI, harga GoTalk, dan daftar fitur MVP ditetapkan pada tahap terkait. PV-D09 tetap mengukur manfaat yang dilaporkan pengguna setelah wawancara; keberhasilan wawancara dan kelulusan tidak menjadi ukuran dalam penelitian produk ini.

## 3. Metode dan klasifikasi bukti

Sumber diprioritaskan dari lembaga pemerintah dan situs resmi penyedia produk. Tanggal pemeriksaan semua sumber dalam dokumen ini adalah **3 Desember 2026**; tanggal publikasi dicatat jika tersedia. Informasi halaman produk tanpa tanggal publikasi diperlakukan sebagai tampilan saat pemeriksaan.

| Jenis catatan | Arti | Batas penggunaan |
|---|---|---|
| Data publik | Informasi yang diterbitkan lembaga terkait | Konteks pasar; tidak langsung menunjukkan permintaan GoTalk |
| Klaim penyedia | Fitur atau penawaran yang tertulis pada situs resmi pesaing | Belum diverifikasi melalui penggunaan produk |
| Interpretasi awal | Kesimpulan kerja dari sumber yang diperiksa | Dapat menjadi acuan perencanaan dengan label hipotesis; perlu pengujian sebelum dinyatakan terbukti |
| Hipotesis pengguna | Dugaan tentang masalah, perilaku, atau pembelian | Tetap Belum Divalidasi sampai bukti yang sesuai tersedia |

Harga yang tidak terbaca tidak diisi dari perkiraan, blog pembanding, atau pengetahuan lama. Klaim jumlah pengguna, tingkat keberhasilan, akurasi, dan latensi pada situs pemasaran tidak dijadikan bukti kinerja atau ukuran pasar GoTalk. Fitur yang tidak ditemukan pada halaman yang diperiksa diberi status belum terverifikasi, bukan dianggap tidak tersedia.

## 4. Konteks pasar Indonesia dan batas ukuran pasar

**Data publik:** ringkasan Kemnaker bertanggal 12 November 2026, berdasarkan Sakernas Agustus 2026, menyebut TPT nasional 4,75%. Informasi ini diperoleh dari teks yang terindeks; halaman tidak menghasilkan isi lengkap saat dibuka. Data digunakan sebagai konteks ketenagakerjaan dengan keterbatasan akses tersebut. [S01 — Profil Ketenagakerjaan Umum Agustus 2026](https://satudata.kemnaker.go.id/infografik/124).

**Interpretasi awal:** data ketenagakerjaan memberi alasan untuk meneliti perjalanan pencarian kerja. Data tersebut belum menunjukkan berapa orang menghadapi masalah wawancara, memiliki perangkat dan browser yang sesuai, mendapat izin asistensi, atau bersedia membayar. TPT bukan ukuran pasar layanan wawancara, dan seluruh penganggur tidak dapat diasumsikan menjadi pelanggan GoTalk.

| Ukuran | Definisi kerja untuk penelitian | Status |
|---|---|---|
| Total pasar potensial | Orang dengan kebutuhan dukungan wawancara pada periode yang ditentukan | Belum dihitung; definisi populasi dan periode perlu ditetapkan |
| Pasar yang dapat dilayani | Bagian populasi yang sesuai segmen, bahasa, perangkat, serta konteks penggunaan yang diizinkan | Belum dihitung; data frekuensi dan kelayakan penggunaan belum tersedia |
| Pasar awal yang realistis dijangkau | Bagian pasar yang dapat dijangkau melalui kanal yang diuji dengan konversi aktual | Belum dihitung; belum ada uji kanal, biaya akuisisi, atau pembelian |

Data rinci umur, pendidikan, pencarian kerja aktif, frekuensi wawancara, dan akses perangkat masih perlu dihimpun. Belum ada proyeksi pendapatan atau pangsa pasar.

## 5. Segmen dan pekerjaan pengguna yang akan diteliti

Tabel berikut menurunkan arah riset dari Visi Produk; isinya belum merupakan hasil wawancara pengguna. Pemilik Produk memilih responden riset awal berupa lulusan baru perguruan tinggi di Indonesia yang belum pernah mengikuti wawancara kerja sama sekali. Kriteria responden ini tidak mengganti target produk yang lebih luas pada PV-D03.

| Segmen | Kebutuhan yang akan diuji | Bukti yang dicari | Hipotesis terkait |
|---|---|---|---|
| Lulusan baru tanpa pengalaman wawancara kerja | Menjelaskan proyek, magang bila ada, dan keterampilan secara terstruktur | Kekhawatiran menjelang wawancara pertama, persiapan yang sudah dilakukan, dan kesulitan yang diamati dalam tugas simulasi | PV-A01–PV-A03, PV-A05, PV-A06, PV-A10 |
| Kandidat pada sesi Indonesia–Inggris | Memahami pertanyaan dan berkomunikasi dalam bahasa yang digunakan | Contoh kesulitan bahasa dan kebutuhan percakapan campuran | PV-A04, PV-A12 |
| Kandidat pada wawancara yang mengizinkan alat bantu | Mengakses petunjuk tanpa mengganggu percakapan | Aturan nyata sesi, kebutuhan izin, frekuensi penggunaan, dan perangkat | PV-A09, PV-A13, PV-A14, PV-A15 |
| Calon pembeli individu | Mendapat manfaat yang layak dibayar | Pengeluaran aktual, pilihan gratis, dan reaksi terhadap penawaran yang diuji | PV-A11 |

Segmen berbahasa Inggris dan sesi berwenang merupakan konteks dalam segmen awal, bukan perluasan target yang telah disetujui secara terpisah. Pengalaman wawancara nyata tidak menjadi syarat rekrutmen responden awal; frekuensi dan aturan sesi nyata harus dibuktikan dari sumber yang relevan atau tindak lanjut setelah peserta mengalaminya.

## 6. Pemetaan pesaing dan alternatif

Matriks ini membandingkan klaim yang terbaca pada halaman resmi. Belum dilakukan instalasi, pembuatan akun, pembelian, atau benchmark.

| Produk / alternatif | Posisi pembanding | Klaim yang relevan | Bahasa dan perangkat | Harga / model yang teramati | Hal yang belum terverifikasi |
|---|---|---|---|---|---|
| Final Round AI | Pesaing langsung untuk asistensi | Asistensi langsung berbasis CV/deskripsi pekerjaan, latihan, dan ringkasan setelah sesi | Halaman menyebut Windows/macOS dan mencantumkan Bahasa Indonesia | Sesi langsung memerlukan Pro; angka harga pada halaman langganan tidak terbaca | Harga checkout, kualitas Bahasa Indonesia/campuran, akurasi, latensi, dan batas paket. Sumber: [S02](https://www.finalroundai.com/interview-copilot), [S03](https://www.finalroundai.com/subscription) |
| LockedIn AI | Pesaing langsung untuk asistensi | Saran langsung berbasis CV/deskripsi pekerjaan serta umpan balik setelah wawancara | Situs menyebut aplikasi Windows/macOS dan dukungan multibahasa; kualitas Indonesia–Inggris belum diuji | Halaman harga menjelaskan Credits, Unlimited, dan Lifetime; nominal belum terbaca | Nominal dan syarat paket, dukungan spesifik percakapan Indonesia–Inggris, serta kualitas produk. Sumber: [S04](https://www.lockedinai.com/ai-copilot), [S05](https://www.lockedinai.com/pricing) |
| Huru | Substitusi untuk latihan dan persiapan | Simulasi wawancara dengan pewawancara AI serta umpan balik | Menyebut aplikasi web, iOS, dan beberapa bahasa; Bahasa Indonesia belum terverifikasi | Situs menyatakan layanan pencari kerja gratis, $0 tanpa langganan; Enterprise melalui penawaran | Kualitas latihan, dukungan Indonesia, dan kondisi penggunaan aktual. Pewawancara AI untuk simulasi dibedakan dari asistensi saat wawancara dengan perekrut. Sumber: [S06](https://huru.ai/) |
| Persiapan mandiri, teman, atau pusat karier | Alternatif perilaku yang perlu ditanyakan kepada pengguna | Cara penggunaan dan manfaat belum diteliti | Belum ada data segmen | Biaya aktual belum diketahui | Ketersediaan, biaya, dan alasan memilih alternatif ini; perlu wawancara pengguna |

Nama paket dan harga adalah keadaan yang diamati saat pemeriksaan dan dapat berubah. Angka berdenominasi dolar tidak dikonversi menjadi harga GoTalk atau daya beli calon pengguna Indonesia.

### 6.1 Temuan yang membatasi klaim pembeda

- **Klaim penyedia:** personalisasi dengan CV dan deskripsi pekerjaan sudah ditawarkan oleh Final Round AI dan LockedIn AI. Karena itu, personalisasi perlu diuji kualitasnya sebagai pembeda GoTalk. [S02](https://www.finalroundai.com/interview-copilot), [S04](https://www.lockedinai.com/ai-copilot).
- **Klaim penyedia:** Final Round AI mencantumkan Bahasa Indonesia. Dukungan dua bahasa saja belum cukup untuk menyimpulkan keunikan; relevansi lokal dan kualitas percakapan campuran perlu diuji. [S02](https://www.finalroundai.com/interview-copilot).
- **Interpretasi awal:** penawaran latihan gratis Huru memberi alasan untuk meneliti alternatif gratis sebelum menyusun penawaran berbayar GoTalk. Keberadaan alternatif gratis tidak membuktikan pengguna akan menolak seluruh produk berbayar. [S06](https://huru.ai/).

## 7. Peluang diferensiasi yang perlu diuji

Usulan arah penelitian berikut tetap hipotesis, bukan perubahan keputusan produk atau fitur MVP baru:

Sesuai PV-R04, pendalaman diprioritaskan pada **konteks lulusan baru Indonesia** dan **kemudahan membaca Jawaban Hibrida**. Masalah pengguna menjadi fokus utama riset; dua kandidat pembeda lainnya tetap dicatat tanpa dianggap sudah terbukti atau dihapus dari arah produk.

| Kandidat pembeda | Cara mengujinya | Batas kesimpulan awal |
|---|---|---|
| Pemahaman konteks lulusan baru Indonesia | Bandingkan relevansi bantuan pada contoh proyek, magang, dan deskripsi pekerjaan lokal | Belum ada bukti pesaing lebih lemah |
| Jawaban Hibrida yang mudah dibaca | Uji konsep poin ringkas dan rincian tambahan pada skenario yang sama | Bentuk rinci PV-D07 belum ditetapkan |
| Kualitas Indonesia–Inggris campuran | Gunakan skenario bahasa campuran dan penilaian keterpahaman | Klaim bahasa pada situs pesaing bukan hasil benchmark |
| Manfaat setelah sesi yang dapat dinilai pengguna | Uji pertanyaan penilaian pascawawancara dan cakupan respons sesuai PV-D09 | Tanpa memasukkan kelulusan atau hasil perekrutan |

## 8. Rencana validasi pengguna

Belum ada peserta yang direkrut atau dihubungi. **Riset langsung dilakukan setelah aplikasi GoTalk tersedia**, bukan sebagai kegiatan yang sudah diselesaikan dalam P01-02. Responden awal adalah lulusan baru perguruan tinggi di Indonesia yang belum pernah mengikuti wawancara kerja sama sekali. Jumlah peserta, batas waktu sejak kelulusan, variasi latar belakang, kanal rekrutmen, jadwal, serta kriteria kesiapan aplikasi belum ditetapkan dan perlu ditentukan sebelum pelaksanaan. Perekrut dapat menjadi sumber tambahan untuk memahami konteks izin, bukan pengganti responden utama atau perubahan segmentasi B2C.

Sesuai PV-R05, urutannya adalah penyelesaian perencanaan P01-03–P01-07, persetujuan final P01 melalui P01-08, pengembangan aplikasi, lalu riset langsung setelah aplikasi tersedia. Riset ini bukan prasyarat penutupan fase P01. Acuan lengkap dan batas persetujuannya tersedia pada [Visi Produk bagian 13.1](Product-Vision.md#131-urutan-perencanaan-pengembangan-dan-validasi).

Prioritas pertama adalah memahami masalah pengguna. Pada responden tanpa pengalaman, pisahkan kekhawatiran atau kebutuhan yang diperkirakan dari kesulitan yang benar-benar diamati saat menggunakan aplikasi dalam simulasi. Jangan meminta atau mencatat pengalaman wawancara kerja yang belum pernah mereka alami.

| Fokus | Hipotesis | Kegiatan yang direncanakan | Hasil yang perlu dicatat |
|---|---|---|---|
| Masalah dan prioritas pengguna — utama | PV-A01–PV-A06, PV-A10 | Gali kekhawatiran wawancara pertama, persiapan aktual, serta tugas CV/proyek dan deskripsi pekerjaan pada aplikasi | Pisahkan pernyataan kekhawatiran dari kesulitan teramati; catat prioritas, dampak, alternatif, dan bukti yang berlawanan |
| Konteks lulusan baru Indonesia dan keterbacaan Jawaban Hibrida — pendalaman utama | PV-A06, PV-A07, PV-A09, PV-A15 | Uji relevansi contoh proyek/magang bila ada dan pembacaan poin ringkas serta rincian tambahan dalam simulasi setelah aplikasi tersedia | Relevansi lokal, keterbacaan, fakta yang tidak sesuai, dan gangguan; belum membuktikan hasil wawancara nyata |
| Bahasa dan perangkat | PV-A04, PV-A12, PV-A13 | Inventaris perangkat serta skenario bahasa yang benar-benar dibutuhkan | Kebutuhan bahasa, akses browser, dan hambatan izin audio |
| Kelayakan asistensi langsung | PV-A14 | Periksa aturan dari pihak perekrutan; tindak lanjuti peserta setelah mengalami sesi nyata | Bedakan dugaan peserta dari aturan yang terkonfirmasi; catat konteks izin dan frekuensi hanya jika bukti tersedia |
| Kemauan membayar | PV-A11 | Gali pengeluaran aktual; uji penawaran setelah kebutuhan dipahami | Bukti perilaku, alternatif gratis, dan respons terhadap penawaran; harga belum ditetapkan |
| Evaluasi dan penilaian setelah wawancara | PV-A08, PV-A16 | Uji pemahaman alur pada simulasi; evaluasi pengalaman dan cakupan respons setelah peserta benar-benar menggunakan GoTalk pada wawancara berwenang | Hasil simulasi diberi label terpisah; respons nyata, ketidakresponsan, serta penilaian positif/negatif belum tersedia |

Contoh pertanyaan awal:

1. Menjelang wawancara kerja pertama, hal apa yang paling Anda khawatirkan dan mengapa?
2. Persiapan atau latihan apa yang sudah Anda lakukan? Apa yang belum terbantu?
3. Proyek kuliah, organisasi, atau magang bila ada yang ingin Anda jelaskan kepada perekrut itu seperti apa?
4. Setelah mencoba tugas simulasi di aplikasi, bagian mana yang sulit dipahami atau digunakan? Contoh bantuan mana yang sesuai atau tidak sesuai dengan pengalaman Anda?
5. Apakah poin ringkas Jawaban Hibrida mudah dibaca? Kapan rincian tambahan membantu atau justru mengganggu?
6. Bahasa dan perangkat apa yang tersedia untuk persiapan Anda? Apakah Anda sudah mengetahui aturan penggunaan alat bantu pada lowongan yang dituju? Jika belum, catat sebagai belum diketahui.
7. Jika pernah mengeluarkan biaya untuk persiapan, untuk apa dan mengapa? Tidak pernah membayar juga merupakan jawaban yang perlu dicatat.
8. Setelah simulasi, apakah pertanyaan penilaian manfaat mudah dipahami? Penilaian ini menguji alur, bukan respons pascawawancara nyata untuk PV-D09.

Hasil riset dicatat tanpa mengarang responden atau kutipan. Status asumsi diperbarui pada [Daftar Asumsi](supporting/product-vision/Assumption-Register.md), dengan bukti, konteks, dan keterbatasan sampel. Jawaban yang menunjukkan minat saja belum menjadi bukti transaksi atau estimasi pasar nasional.

Temuan simulasi tidak disamakan dengan bukti wawancara bersama perekrut. PV-A08 dan pengukuran respons nyata PV-A16 memerlukan tindak lanjut setelah peserta mengalami wawancara; simulasi tidak dihitung sebagai wawancara nyata dalam PV-D09. Seluruh hipotesis tetap Belum Divalidasi pada saat task ditutup.

## 9. Batasan dan kesenjangan bukti

- Kebutuhan pengguna Indonesia dan kemauan membayar belum divalidasi.
- Harga numerik Final Round AI dan LockedIn AI belum berhasil dibaca; syarat checkout dan pajak belum diketahui.
- Klaim fitur, bahasa, dan platform belum diuji secara langsung.
- Sumber Kemnaker terbaca melalui indeks pencarian; halaman penuh serta rincian tabel BPS perlu diperiksa pada riset lanjutan.
- Belum ada perhitungan ukuran pasar, pembelian uji, pengujian kanal, atau benchmark pesaing.
- Pemetaan ini belum mencakup seluruh produk lokal, pusat karier, dan layanan pelatihan di Indonesia.

Pemilik Produk menerima keterbatasan tersebut untuk penutupan P01-02 melalui PV-R04. Final Round AI, LockedIn AI, dan Huru dinilai cukup sebagai pembanding tahap ini; perluasan pembanding lokal, pendalaman harga, serta penghitungan ukuran pasar tidak menjadi syarat tambahan untuk penutupan yang telah disetujui. Data yang belum diperoleh tetap berlabel belum diketahui.

## 10. Dependency dan dampak terhadap perencanaan

- P01-01 sudah Selesai secara administratif; acuan produk tetap Disetujui.
- [Daftar Keputusan](supporting/product-vision/Decision-Register.md) tetap menjadi sumber PV-D01–PV-D10. Temuan riset dapat menjadi usulan revisi, bukan persetujuan otomatis.
- [Daftar Asumsi](supporting/product-vision/Assumption-Register.md) menjadi sumber status 16 hipotesis awal; dokumen ini menyimpan bukti pasar dan rencana pengujiannya.
- P01-02 Disetujui dan Selesai berdasarkan PV-R04; riset langsung setelah aplikasi tersedia merupakan pekerjaan lanjutan, bukan hasil yang telah diperoleh.
- P01-03 dapat menggunakan arah yang disetujui dan dua prioritas pendalaman sebagai dasar awal cakupan MVP, dengan kebutuhan pengguna tetap berlabel hipotesis. Bukti langsung pengguna bukan syarat penutupan P01-02 atau dimulainya P01-03 sesuai keputusan penundaan riset ini.
- P01-04 dapat menyusun perkiraan biaya dan model bisnis sementara berdasarkan sumber yang dapat ditelusuri serta asumsi yang diberi label. Kemauan membayar dan harga GoTalk tetap belum tervalidasi; bukti langsungnya dikumpulkan setelah aplikasi tersedia, bukan menjadi prasyarat penyelesaian perencanaan P01-04. Harga layanan penyedia yang dipakai dalam estimasi tetap perlu diperiksa pada tahap terkait.

[P01-03 — Cakupan Produk MVP](Product-Scope-MVP.md) Disetujui dan task Selesai pada 4 Desember 2026 melalui PV-R10. Cakupan serta penundaan PV-R07/PV-R08 dan sepuluh aturan analitik PV-R09 tetap berlaku. Temuan publik, rencana riset P01-02, definisi PV-D09, dan urutan validasi PV-R05 tidak berubah. [P01-04 — Biaya AI & Model Bisnis](AI-Cost-Business-Model.md) telah dimulai sebagai Draf / Dalam Proses melalui PV-R11; fase P01 belum ditutup.

## 11. Kriteria penerimaan P01-02

- [x] P01-02 dimulai sebagai Draf dengan dependency ke acuan P01-01.
- [x] Hipotesis awal terdaftar dan dapat ditelusuri ke Visi Produk.
- [x] Pemetaan awal tiga produk pembanding memiliki sumber resmi dan tanggal pemeriksaan.
- [x] Data publik, klaim penyedia, interpretasi, dan hipotesis dibedakan.
- [x] Rencana validasi dan kesenjangan bukti dicatat.
- [x] Responden, waktu riset, fokus masalah pengguna, dan dua prioritas pembeda ditetapkan oleh Pemilik Produk.
- [x] Tiga produk pembanding dinilai cukup untuk tahap ini; keterbatasan harga, ukuran pasar, dan bukti yang belum tersedia diterima Pemilik Produk.
- [x] Temuan publik dan keterbatasannya dirangkum; 16 asumsi tetap Belum Divalidasi karena belum ada bukti langsung.
- [x] Pemilik Produk menyetujui hasil dan penutupan P01-02 melalui PV-R04 pada 3 Desember 2026.

Pekerjaan yang belum dilakukan dan diterima sebagai tindak lanjut, bukan sebagai hasil yang sudah selesai:

- [ ] Profil kebutuhan dan prioritas segmen dilengkapi dengan bukti langsung setelah aplikasi tersedia.
- [ ] Pengujian relevansi konteks lulusan baru Indonesia dan keterbacaan Jawaban Hibrida dilaksanakan pada aplikasi.
- [ ] Bukti wawancara nyata untuk PV-A08 dan cakupan respons PV-A16 dikumpulkan setelah peserta mengalami sesi yang relevan.
- [ ] Harga, batas paket, ukuran pasar, atau pembanding lokal diperdalam bila diperlukan untuk keputusan tahap berikutnya; hasil yang belum diperoleh tetap diberi label.

Butir tindak lanjut yang belum dicentang tidak membatalkan penutupan yang telah disetujui; tidak ada riset langsung yang diklaim selesai.

## 12. Keputusan Pemilik Produk dan pertanyaan riset lanjutan

Keputusan berikut disampaikan melalui chat pada 3 Desember 2026 dan dicatat pada PV-R04:

| No. | Keputusan yang disetujui | Penerapan |
|---|---|---|
| 1 | Responden adalah lulusan baru perguruan tinggi tanpa pengalaman wawancara sama sekali; riset dilakukan setelah aplikasi tersedia | Kriteria dan urutan kegiatan pada bagian 5 dan 8 |
| 2 | Pembanding yang ada sudah cukup | Final Round AI, LockedIn AI, dan Huru dipertahankan untuk tahap ini |
| 3 | Masalah pengguna menjadi fokus utama | Prioritas wawancara riset dan observasi pada bagian 8 |
| 4 | Perdalam konteks lulusan baru Indonesia dan kemudahan membaca Jawaban Hibrida | Dua prioritas pembeda pada bagian 7 dan 8; belum merupakan hasil uji |
| 5 | Keterbatasan bukti diterima | Kesenjangan pada bagian 9 tetap tercatat dan tidak diisi dengan perkiraan |
| 6 | Hasil P01-02 disetujui dan task boleh ditutup | Dokumen 1.0.0 Disetujui; task Selesai pada 2026-12-03 |

Pada instruksi lanjutan "Selaraskan urutan validasi", Pemilik Produk menyetujui penyelarasan melalui PV-R05. Ketergantungan P01-04 dan persetujuan final fase P01 mengikuti bagian 10 serta Visi Produk bagian 13.1; keenam keputusan awal di atas dan hasil riset publik tetap berlaku.

Pertanyaan empiris berikut belum terjawab oleh persetujuan administratif:

| Pertanyaan | Kaitan | Langkah untuk menjawab |
|---|---|---|
| Masalah mana yang paling penting bagi lulusan baru tanpa pengalaman wawancara? | PV-A01–PV-A10 | Setelah aplikasi tersedia, bandingkan kekhawatiran, persiapan aktual, dan kesulitan teramati pada simulasi |
| Seberapa sering kandidat mendapat kesempatan asistensi yang diizinkan? | PV-A14, PV-D02 | Gali aturan dan pengalaman kandidat/perekrut |
| Apa nilai berbayar yang dapat dibedakan dari alternatif gratis? | PV-A11, PV-D08 | Riset alternatif dan uji penawaran |
| Apakah akses web awal dan Bahasa Indonesia–Inggris sesuai perangkat dan kebutuhan pengguna? | PV-A12, PV-A13 | Inventaris perangkat dan kebutuhan bahasa pada persiapan serta simulasi |
| Bagaimana memastikan penilaian setelah wawancara cukup mudah dipahami dan diisi? | PV-A16, PV-D09 | Uji pertanyaan dan alur penilaian |

## 13. Referensi dan tanggal pemeriksaan

Semua sumber diperiksa pada **2026-12-03**. Halaman produk tidak menampilkan tanggal publikasi yang dapat dipastikan; angka dan klaim berlaku sebagai catatan saat diperiksa.

| ID | Sumber | Bukti yang dipakai | Keterbatasan akses / verifikasi |
|---|---|---|---|
| S01 | [Kemnaker — Profil Ketenagakerjaan Umum Agustus 2026](https://satudata.kemnaker.go.id/infografik/124) | Konteks Sakernas Agustus 2026; publikasi 12 November 2026 | Teks terindeks terbaca; halaman penuh tidak menghasilkan teks |
| S02 | [Final Round AI — Interview CoPilot](https://www.finalroundai.com/interview-copilot) | Klaim fitur, konteks CV/deskripsi pekerjaan, bahasa, dan platform | Belum diuji |
| S03 | [Final Round AI — Subscription](https://www.finalroundai.com/subscription) | Halaman rujukan harga | Nominal tidak terbaca pada pemeriksaan |
| S04 | [LockedIn AI — AI Copilot](https://www.lockedinai.com/ai-copilot) | Klaim fitur, personalisasi, bahasa, dan platform | Belum diuji; dukungan spesifik Indonesia–Inggris belum dikonfirmasi |
| S05 | [LockedIn AI — Pricing](https://www.lockedinai.com/pricing) | Nama/model paket yang dijelaskan pada FAQ | Nominal belum tampil pada teks yang terbaca |
| S06 | [Huru — Produk dan harga](https://huru.ai/) | Klaim simulasi, umpan balik, perangkat, dan penawaran gratis individu | Belum diuji; syarat penggunaan aktual belum diaudit |

Acuan internal: [Visi Produk](Product-Vision.md), [Daftar Keputusan](supporting/product-vision/Decision-Register.md), [Daftar Asumsi](supporting/product-vision/Assumption-Register.md), dan [Log Peninjauan](supporting/product-vision/Review-Log.md).

## 14. Riwayat perubahan

| Versi | Tanggal | Perubahan | Status |
|---|---|---|---|
| 0.1.0 | 2026-12-03 | Memulai P01-02 dengan konteks pasar, pemetaan awal tiga produk, sumber resmi, rencana validasi 16 hipotesis, dan keterbatasan bukti | Draf |
| 1.0.0 | 2026-12-03 | Menyetujui hasil dan menutup P01-02 melalui PV-R04; menetapkan responden tanpa pengalaman wawancara, riset setelah aplikasi tersedia, fokus masalah pengguna, dua prioritas pembeda, kecukupan pembanding, dan penerimaan keterbatasan. Hipotesis tetap Belum Divalidasi | Disetujui |
| 1.1.0 | 2026-12-03 | Menyelaraskan dependency P01-04 dan penutupan fase P01 melalui PV-R05: riset langsung dilaksanakan setelah aplikasi tersedia, bukan prasyarat persetujuan perencanaan. Hasil publik, keputusan awal, dan status task Selesai tidak berubah | Disetujui |
| 1.1.1 | 2026-12-03 | Menautkan draf P01-03 yang dimulai melalui PV-R06; hasil riset, urutan validasi, dan status task P01-02 tidak berubah | Disetujui |
| 1.1.2 | 2026-12-04 | Menyinkronkan referensi Cakupan Produk MVP v0.2.0 dan lima keputusan melalui PV-R07; temuan sumber publik, rencana riset, serta status task P01-02 tidak berubah | Disetujui |
| 1.1.3 | 2026-12-04 | Menyinkronkan referensi Cakupan Produk MVP v0.3.0 dan konfirmasi PV-R08; latihan AI lengkap serta analitik perkembangan masuk MVP, sementara hasil publik, rencana riset, dan status task P01-02 tidak berubah | Disetujui |
| 1.1.4 | 2026-12-04 | Menyinkronkan referensi Cakupan Produk MVP v0.4.0 dan keputusan analitik PV-R09; temuan sumber publik, rencana riset, serta status task P01-02 tidak berubah | Disetujui |
| 1.1.5 | 2026-12-04 | Menyinkronkan persetujuan Cakupan Produk MVP v1.0.0 dan penutupan P01-03 melalui PV-R10; temuan publik, rencana riset, serta status task P01-02 tidak berubah | Disetujui |
| 1.1.6 | 2026-12-04 | Menyinkronkan dimulainya P01-04 melalui PV-R11 tanpa mengubah temuan atau keputusan riset | Disetujui |
| 1.1.7 | 2026-12-08 | Selaraskan konteks platform dan rencana riset perangkat dengan PV-R71. Temuan publik mengacu pada sumber bertanggal 3 Desember 2026. | Disetujui |
