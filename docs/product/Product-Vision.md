---
document_id: GOTALK-P01-01
title: Visi Produk — GoTalk
version: 1.4.0
status: Disetujui
task_status: Selesai
completed_at: 2026-12-03
phase: P01 — Perencanaan Produk
owner: Pemilik Produk
created_at: 2026-12-01
updated_at: 2026-12-08
language: id
approved_at: 2026-12-08
approved_by: Pemilik Produk
dependencies:
  - supporting/product-vision/Decision-Register.md
  - supporting/product-vision/Assumption-Register.md
  - supporting/product-vision/Review-Log.md
reference: https://app.notion.com/p/423fea28236f81a182e6e898b4c12d48
---

# Visi Produk — GoTalk

## 0. Tujuan dokumen dan status keputusan

Dokumen ini menjelaskan alasan GoTalk dibuat, pihak yang dilayani, nilai yang ingin diberikan, dan cara keberhasilannya dievaluasi. Pemilik Produk menyetujui seluruh Visi Produk dan PV-D01–PV-D10 melalui instruksi "saya setujui semua untuk Product-Vision" pada 3 Desember 2026. Persetujuan dicatat sebagai versi 1.0.0 dalam [Log Peninjauan](supporting/product-vision/Review-Log.md), entri PV-R01. Dokumen ini menjadi acuan arah produk; PRD, arsitektur teknis, dan rincian implementasi tetap ditetapkan pada tahap terkait. Pilihan baru setelah versi ini tetap memerlukan persetujuan eksplisit. Roadmap sumbernya adalah GoTalk — Master Development Roadmap v1.0, bertanggal 25 November 2026.

Revisi produk 1.1.0 mencatat perubahan PV-D09 yang disetujui Pemilik Produk pada 3 Desember 2026 melalui PV-R02: penilaian dilakukan setelah pengguna selesai wawancara dan mengukur manfaat GoTalk yang dirasakan pengguna. Hasil kelulusan atau keberhasilan wawancara dikeluarkan dari pengukuran, dan jadwal penilaian awal bulan dihapus.

Revisi 1.2.0 mencatat penyelarasan urutan validasi yang diinstruksikan Pemilik Produk pada 3 Desember 2026 melalui PV-R05: perencanaan P01 dan persetujuan finalnya dapat diselesaikan sebelum riset langsung; riset tersebut dilakukan setelah aplikasi tersedia. [P01-02 — Analisis Pasar & Pesaing](Market-Competitor-Analysis.md) tetap Disetujui dan task Selesai berdasarkan PV-R04. P01-01 tetap **Selesai** berdasarkan PV-R03 dan arah PV-D01–PV-D10 tidak berubah. Seluruh 16 hipotesis pada [Daftar Asumsi](supporting/product-vision/Assumption-Register.md) masih Belum Divalidasi. Responden riset tetap lulusan baru tanpa pengalaman wawancara; kriteria ini tidak mengganti target produk PV-D03.

Versi 1.3.3 menyinkronkan dimulainya [P01-04 — Biaya AI & Model Bisnis](AI-Cost-Business-Model.md) sebagai Draf / Dalam Proses melalui PV-R11. Seluruh [Cakupan Produk MVP](Product-Scope-MVP.md) disetujui dan task P01-03 ditutup melalui PV-R10. Empat belas kemampuan, MVP-D01–MVP-D06, dan MVP-AN01–MVP-AN10 tetap mengikuti PV-R07–PV-R09. Rincian PRD tetap terbuka dan seluruh 16 hipotesis belum tervalidasi.

Versi 1.4.0 mencatat revisi PV-D06 melalui PV-R71 pada 8 Desember 2026. GoTalk menjadi web-first dengan latihan wawancara dan asistensi berizin di Google Meet sebagai cakupan awal. Chrome di Windows menjadi target uji pertama.

Kosakata status:
- **Dasar:** sudah tercantum dalam ide atau roadmap awal; belum tentu disetujui secara formal.
- **Diusulkan:** rekomendasi untuk ditinjau.
- **Belum divalidasi:** hipotesis yang memerlukan riset pengguna atau pengukuran.
- **Terbuka:** keputusan belum ditetapkan.
- **Disetujui:** hanya setelah ada persetujuan eksplisit dari Pemilik Produk dengan tanggal dan versi.

Riset sumber publik telah dicatat dalam [Analisis Pasar & Pesaing](Market-Competitor-Analysis.md); riset langsung pengguna, verifikasi menyeluruh harga penyedia, dan benchmark teknis belum dilakukan. Persetujuan arah produk tidak memvalidasi hipotesis atau membuktikan hasil. Target numerik tetap merupakan hipotesis sampai diuji.

## 1. Identitas produk

| Atribut | Definisi produk | Status |
|---|---|---|
| Nama produk | GoTalk | Disetujui |
| Kategori | Copilot Wawancara AI, dalam kategori Asisten Wawancara & Karier AI sesuai istilah roadmap | Disetujui; PV-D01 |
| Bentuk produk | Aplikasi web | Disetujui; PV-R71 |
| Pelanggan utama | Lulusan baru / pencari kerja awal karier | Disetujui; PV-D03; hipotesis pasar belum divalidasi |
| Platform awal | Browser desktop, dengan Chrome di Windows sebagai target uji pertama | Disetujui; PV-D06, PV-R71 |
| Segmen bisnis awal | B2C | Disetujui; PV-D08 |
| Geografi pasar | Indonesia sebagai pasar awal | Disetujui; PV-D04; hipotesis pasar belum divalidasi |
| Bahasa | Bahasa Indonesia dan Inggris | Disetujui; PV-D05; kualitas masih perlu diuji |
| Pemrosesan AI | Pendekatan yang memprioritaskan cloud | Disetujui sebagai arah konseptual; arsitektur ditetapkan melalui ADR |
| Distribusi | Akses melalui situs web GoTalk | Disetujui; PV-R71 |

### 1.1 Alternatif positioning

- A — Asisten Wawancara AI: berfokus pada bantuan real-time dalam wawancara yang mengizinkannya. Paling dekat dengan konsep awal; manfaatnya dibatasi oleh aturan dan frekuensi wawancara.
- B — Copilot Wawancara AI: persiapan, latihan, bantuan yang diizinkan, dan peningkatan. Nilai bagi pengguna lebih luas; memerlukan scope yang disiplin. **Dipilih dan disetujui melalui PV-D01.**
- C — Copilot Karier AI: menambahkan pengembangan CV, pencarian kerja, perencanaan karier, dan negosiasi gaji. Berpotensi lebih luas, tetapi terlalu besar untuk produk awal.

Identitas yang disetujui adalah B. PV-D02 menetapkan asistensi langsung terlebih dahulu dengan penggunaan berwenang dan persiapan dasar. C tetap menjadi opsi ekspansi. Aset merek, tagline, framework, dan basis data ditetapkan melalui keputusan terpisah.

## 2. Gambaran umum produk

Definisi produk yang disetujui: GoTalk adalah aplikasi web bertenaga AI yang membantu pencari kerja mempersiapkan diri, berlatih, memahami, dan menjalani wawancara menggunakan saran yang didasarkan pada pengalaman, keterampilan, dan target pekerjaan yang telah diverifikasi.

Chatbot biasanya mengharuskan pengguna memberikan konteks secara manual; GoTalk bertujuan mengurangi beban tersebut dengan menghubungkan informasi kandidat yang relevan dengan konteks wawancara atau latihan yang sedang berlangsung. Ini adalah hipotesis produk, bukan keunggulan kompetitif yang telah diverifikasi.

| Pilar produk | Nilai yang dituju | Kapabilitas kandidat | Status |
|---|---|---|---|
| Persiapan | Mempersiapkan diri untuk pekerjaan tertentu | Profil kandidat, CV, portofolio, deskripsi pekerjaan, perkiraan pertanyaan | Arah produk disetujui; persiapan dasar dalam PV-D02; rincian scope di P01-03 |
| Latihan | Meningkatkan komunikasi sebelum wawancara | Wawancara simulasi, pertanyaan lanjutan, latihan bahasa, umpan balik | Latihan wawancara AI lengkap masuk MVP melalui MVP-D01 pada PV-R08; rincian PRD dan urutan implementasi belum ditetapkan |
| Asistensi | Memahami pertanyaan dan menampilkan saran faktual dalam sesi langsung yang berwenang | Transkripsi audio, pemahaman pertanyaan, petunjuk sesuai konteks | Prioritas awal disetujui melalui PV-D02; rincian scope di P01-03 |
| Peningkatan | Belajar dari sesi | Penilaian manfaat, analisis kualitas jawaban, dan analitik perkembangan | Cakupan mengikuti MVP-D01/MVP-D04; sepuluh aturan data analitik mengikuti MVP-D06 pada PV-R09. Laporan lengkap menyusul; skala/rubrik dan pelaksanaan teknis belum ditentukan |

Keempat pilar tersebut menggambarkan arah produk, bukan daftar fitur MVP. Candidate Knowledge dan AI Intelligence adalah kapabilitas konseptual bersama, bukan keputusan modul arsitektur.

## 3. Pernyataan masalah dan hipotesis

Rumusan masalah inti yang disetujui sebagai dasar riset: adanya kesenjangan antara kompetensi nyata kandidat dan kemampuannya mengomunikasikan kompetensi tersebut secara efektif dalam wawancara. Hipotesis berikut tetap belum divalidasi.

| ID | Hipotesis | Dampak potensial | Bukti yang dibutuhkan |
|---|---|---|---|
| PS-001 | Kandidat salah memahami pertanyaan perekrut | Jawaban tidak relevan | Contoh dari wawancara |
| PS-002 | Kandidat kesulitan menyusun jawaban | Jawaban tidak jelas atau terlalu panjang | Wawancara simulasi yang diamati |
| PS-003 | Tekanan situasional membuat kandidat sulit mengingat pengalaman yang relevan | Jawaban tidak lengkap | Wawancara dan observasi |
| PS-004 | Pertanyaan berbahasa Inggris atau campuran menimbulkan hambatan | Kesalahpahaman | Wawancara dengan konteks bahasa tertentu |
| PS-005 | Kandidat yang belum berpengalaman kekurangan latihan | Persiapan buruk | Cerita dari pencari kerja terkini |
| PS-006 | Kandidat kesulitan memetakan pengalaman ke persyaratan pekerjaan | Komunikasi keterampilan yang lemah | Tugas berbasis CV/JD |
| PS-007 | Saran AI generik tidak sesuai dengan fakta kandidat | Petunjuk tidak akurat atau tidak dapat digunakan | Perbandingan saran generik dan saran berbasis konteks |
| PS-008 | Kandidat tidak dapat mengevaluasi kinerjanya dengan mudah | Kesalahan berulang | Wawancara lanjutan |
| PS-009 | Interaksi chatbot manual mengganggu percakapan | Distraksi | Tugas usability |

Kemungkinan penyebab: kurangnya pengetahuan wawancara, struktur komunikasi, tekanan situasional, dan hambatan bahasa. Tidak satu pun hipotesis ini menetapkan prevalensi, tingkat keparahan, atau kemauan membayar.

## 4. Visi, misi, dan tujuan

**Visi (disetujui):** Memudahkan pencari kerja mengomunikasikan kompetensi nyata mereka secara jelas dan percaya diri, terlepas dari pengalaman wawancara atau hambatan bahasa.

**Misi (disetujui):** Menyediakan persiapan, latihan, dan asistensi wawancara yang sesuai konteks serta diizinkan; relevan, tepat waktu, jujur, mudah digunakan, dan menghormati privasi.

Tujuan:
- OBJ-01: Meningkatkan kesiapan wawancara melalui konteks pekerjaan tertentu.
- OBJ-02: Membantu pengguna mengomunikasikan keterampilan dan pengalaman yang telah diverifikasi secara jelas.
- OBJ-03: Mengurangi interaksi manual dan beban kognitif yang tidak perlu.
- OBJ-04: Mendukung komunikasi Bahasa Indonesia dan Inggris, dengan tunduk pada validasi.
- OBJ-05: Melindungi kerahasiaan informasi kandidat dan pewawancara.
- OBJ-06: Menetapkan biaya AI per sesi yang berkelanjutan sebelum skala komersial.

Bukan tujuan: menjamin hasil perekrutan, menggantikan kompetensi kandidat, membuat keputusan perekrutan, atau mengakali aturan asesmen.

## 5. Target pengguna dan pasar awal

| Segmen | Pekerjaan yang ingin diselesaikan | Potensi trade-off |
|---|---|---|
| Lulusan baru / pencari kerja awal karier | Mempelajari struktur wawancara dan menjelaskan proyek atau magang | Sensitif terhadap anggaran dan kemauan membayar belum teruji |
| Pencari kerja berpengalaman | Memilih contoh yang relevan dan mengomunikasikan dampak | Memerlukan konteks yang lebih luas sesuai peran |
| Career switcher | Menjelaskan keterampilan yang dapat dialihkan | Personalisasi lebih bernuansa |
| Kandidat yang mengikuti wawancara berbahasa Inggris | Memahami pertanyaan dan mengungkapkan pengalaman yang ada | Risiko akurasi multibahasa dan latensi |
| Profesional TI | Berlatih komunikasi teknis dan perilaku | Asesmen terbatas mungkin melarang asistensi; kedalaman domain teknis |
| Freelancer | Mempersiapkan diskusi dan wawancara dengan klien | Pola pembelian dan penggunaan berbeda |

Target pengguna awal yang disetujui melalui PV-D03 adalah lulusan baru / pencari kerja awal karier. PV-D04 menetapkan Indonesia sebagai pasar awal. Konteks yang akan diteliti mencakup wawancara jarak jauh berbahasa Indonesia, Inggris, atau campuran. Kecocokan segmen ini tetap merupakan hipotesis riset. Alternatif yang tercatat meliputi kandidat berpengalaman yang menargetkan pekerjaan internasional dan perluasan awal ke negara ASEAN; alternatif tersebut belum dipilih. P01-02 mencatat konteks pasar dan kesenjangan bukti; validasi langsung geografi, harga, dan jenis wawancara ditindaklanjuti setelah aplikasi tersedia sesuai PV-R04.

PV-D08 menetapkan B2C sebagai segmentasi bisnis awal, dengan pembeli dan pengguna akhir dapat merupakan individu yang sama. Lisensi B2B untuk universitas atau pusat karier tetap menjadi kemungkinan masa depan.

## 6. Persona pengguna (sementara, fiktif)

### Persona A — Kandidat awal karier
- Konteks: melamar peran tingkat pemula; memiliki tugas kuliah, proyek, atau magang tetapi pengalaman wawancara terbatas.
- Kebutuhan: memperkirakan pertanyaan, menemukan contoh yang relevan, menyusun jawaban, dan membangun kepercayaan diri.
- Hambatan: latihan wawancara terbatas, anggaran, dan ketidakpastian tentang hal yang harus disampaikan.
- Hasil yang diinginkan: menyampaikan keterampilan nyata dengan contoh yang jelas dan relevan.

### Persona B — Kandidat yang melamar peran berbahasa Inggris
- Konteks: memiliki kualifikasi yang relevan tetapi kesulitan berbicara dalam bahasa Inggris di bawah tekanan.
- Kebutuhan: memahami pertanyaan, berlatih jawaban berbahasa Inggris, dan memperoleh dukungan bahasa ringkas saat diizinkan.
- Hambatan: percakapan campuran, jargon, aksen, dan takut salah memahami.
- Hasil yang diinginkan: berkomunikasi secara akurat tanpa mengarang kualifikasi.

### Persona C — Career switcher berpengalaman
- Konteks: melamar di bidang baru dengan pengalaman yang dapat dialihkan.
- Kebutuhan: memilih contoh yang kredibel, menyelaraskan pengalaman dengan persyaratan pekerjaan, dan mempersiapkan pertanyaan lanjutan.
- Hambatan: istilah peran yang belum dikenal, riwayat CV yang kompleks, dan risiko saran generik yang tidak relevan.
- Hasil yang diinginkan: menunjukkan kompetensi yang dapat dialihkan.

Persona bersifat ilustratif; nama, demografi, pendapatan, perilaku, dan peringkat masalah belum dikumpulkan. Validasi melalui riset pengguna.

## 7. Proposisi nilai, positioning, dan diferensiasi

**Proposisi nilai (disetujui):** Untuk pencari kerja yang kesulitan menyampaikan kemampuan nyata mereka saat wawancara, GoTalk menghubungkan profil kandidat yang telah diverifikasi dan konteks pekerjaan dengan latihan serta asistensi ringkas, jika diizinkan, sehingga mereka dapat berkomunikasi lebih jelas tanpa mengarang pengalaman.

Pembeda kandidat yang perlu diuji:
- Konteks yang didasarkan pada CV, portofolio, pengalaman, dan deskripsi pekerjaan yang telah dikonfirmasi pengguna, bukan jawaban generik.
- Petunjuk singkat dan mudah dibaca, bukan skrip panjang yang mengganggu percakapan.
- Penanganan Bahasa Indonesia/Inggris dan bahasa campuran, jika terbukti melalui benchmark.
- Pengalaman terpadu dari persiapan hingga peningkatan, bukan ketergantungan pada sesi langsung saja.
- Kendali pengguna yang jelas atas perekaman, data sesi, dan penggunaan AI.

Hal-hal tersebut adalah hipotesis, bukan klaim bahwa pesaing tidak memiliki fitur serupa. P01-02 memuat perbandingan pasar awal; kemauan membayar belum divalidasi dan riset langsungnya ditunda sampai aplikasi tersedia sesuai PV-R04.

Contoh ilustratif: pertanyaan tentang kerja sama tim menghasilkan petunjuk dari proyek yang telah dikonfirmasi kandidat, seperti peran, tantangan, tindakan nyata, dan hasil nyata. Jika tidak ada contoh kerja sama tim yang telah diverifikasi, GoTalk meminta pengguna menyediakannya saat persiapan atau memberi sinyal bahwa konteks belum cukup; GoTalk tidak mengarang cerita.

## 8. Pengalaman produk dan mode penggunaan

Alur konseptual (bukan desain UI):
1. Kandidat memberikan dan mengonfirmasi fakta profil serta peran yang dituju.
2. Kandidat mempersiapkan atau melatih pertanyaan sesuai peran.
3. Hanya untuk sesi langsung yang berwenang, kandidat mengonfirmasi izin yang berlaku dan secara aktif memulai perekaman. Status yang terlihat dan kontrol berhenti tersedia.
4. Sistem mengidentifikasi pertanyaan dan menampilkan saran ringkas berbasis fakta; pengguna menentukan cara menyampaikan jawabannya sendiri.
5. Kandidat mengakhiri sesi, meninjau umpan balik yang tersedia, atau memilih apakah data akan disimpan/dihapus.

Jika pewawancara atau asesmen melarang asistensi AI, asistensi langsung tidak ditawarkan untuk sesi tersebut; kandidat dapat berlatih sebelumnya. Perekaman audio memerlukan persetujuan/otorisasi yang berlaku. Jangan menganggap checkbox dari kandidat saja sebagai bukti otorisasi. Jangan merekam percakapan yang tidak terkait, beroperasi secara tersembunyi, atau mengimplementasikan penghindaran aturan asesmen. Detail desain persetujuan ditunda ke PRD/ADR.

Fokus awal yang disetujui dan alternatif yang dipertimbangkan:

- Assist-first: mengikuti penekanan M0/M2 pada roadmap; menguji pipeline real-time yang menjadi pembeda, tetapi menghadapi risiko otorisasi dan frekuensi penggunaan. Ini adalah arah yang disetujui dalam PV-D02: asistensi langsung terlebih dahulu dengan penggunaan berwenang dan persiapan dasar.
- Prepare/Practice-first: memvalidasi nilai dan penggunaan berulang yang lebih aman; menunda pembeda real-time awal.
- Hibrida tipis: memvalidasi alur persiapan minimal bersama pipeline asistensi langsung berwenang, menggunakannya sebagai fondasi konteks bersama, dan menunda wawancara simulasi/analitik lengkap ke M3 kecuali riset pengguna mendukung investasi lebih awal. Alternatif ini belum dipilih dalam PV-D02.

PV-D07 menetapkan Jawaban Hibrida sebagai format output AI. MVP-D02 pada [Cakupan Produk MVP](Product-Scope-MVP.md#9-keputusan-cakupan-dan-hasil-peninjauan) menjabarkannya melalui PV-R07: jawaban ringkas menjadi yang utama, sedangkan jawaban panjang hanya ketika pengguna membutuhkan. Bantuan tetap didasarkan pada fakta kandidat; panjang dan tata penyajian rinci ditetapkan dalam PRD.

MVP-D03 mempertahankan pengisian profil kandidat beserta deskripsinya dengan unggah CV PDF saja sebagai pelengkap. MVP-D04 memasukkan penilaian manfaat dan analisis otomatis kualitas jawaban setelah sesi; analisis harus bertumpu pada jawaban kandidat yang tersedia secara sah, tidak menganggap saran AI sebagai jawaban aktual, serta tidak menggantikan penilaian manfaat PV-D09. Laporan evaluasi lengkap menyusul; rubrik analisis dan kebijakan datanya masih perlu dirinci.

PV-R08 memasukkan latihan wawancara AI lengkap dan analitik perkembangan ke dalam MVP tanpa mengubah prioritas asistensi langsung PV-D02. Rincian analitik melalui PV-R09 mengikuti MVP-AN01–MVP-AN10: tiga aspek penilaian, skor dan penjelasan per sesi, kelompok pembanding gabungan kategori pertanyaan/posisi/bahasa, dan minimal tiga sesi sebanding sebelum tren. Retensi sampai dihapus hanya berlaku untuk tanggal, jenis sesi, konteks pekerjaan, serta hasil analisis; penghapusan tersedia per sesi dan seluruh riwayat. Identitas tetap konsisten, tetapi kewajiban akun dan mekanisme penyimpanan belum dipilih. Jawaban lengkap dan audio mentah tidak otomatis disimpan; analisis ulang bersyarat pada jawaban yang masih tersedia secara sah. Latihan tetap terpisah dari wawancara nyata dan tidak masuk hitungan PV-D09.

## 9. Prinsip dan batasan produk

| ID | Prinsip | Implikasi produk |
|---|---|---|
| PP-01 | Kandidat tetap memegang kendali | AI memberikan saran; pengguna mengendalikan perekaman, penghentian, dan jawaban |
| PP-02 | Kebenaran lebih utama daripada kefasihan | Tidak mengarang pekerjaan, kredensial, pencapaian, atau pengalaman pribadi |
| PP-03 | Konteks lebih utama daripada konten generik | Gunakan fakta yang telah dikonfirmasi dan konteks pekerjaan yang relevan; beri sinyal jika konteks kurang |
| PP-04 | Kurangi beban kognitif | Output ringkas dan mudah dibaca serta interaksi yang tidak perlu seminimal mungkin |
| PP-05 | Hanya penggunaan berwenang | Tidak ada perekaman tersembunyi atau penghindaran aturan wawancara |
| PP-06 | Privasi sebagai bawaan | Minimalkan data dan hindari penyimpanan audio mentah secara default; izinkan penghapusan |
| PP-07 | Andal sebelum kaya fitur | Prioritaskan perilaku inti yang dapat diprediksi dan error yang mudah dipahami |
| PP-08 | Penggunaan AI berkelanjutan | Ukur dan batasi penggunaan; hindari komitmen tanpa batas tanpa bukti |
| PP-09 | Ketidakpastian transparan | Jangan menyajikan tebakan model sebagai fakta terverifikasi |
| PP-10 | Komunikasi inklusif | Evaluasi kebutuhan bahasa dan aksesibilitas dengan skenario yang representatif |

Batasan arah produk yang disetujui untuk scope awal: tidak ada komitmen mobile/macOS, AI offline penuh, integrasi ATS, lamaran kerja otomatis, admin perusahaan, respons lisan otomatis, atau jaminan hasil perekrutan. Konfirmasi scope aktual dalam P01-03. Kebijakan privasi, retensi, dukungan perangkat, dan persyaratan legal yang tepat masih perlu dirinci pada tahap terkait.

## 10. Metrik keberhasilan dan rencana validasi

Tidak ada nilai di bawah ini yang merupakan hasil terukur. Target yang diusulkan adalah baseline diskusi, bukan kriteria penerimaan yang mengikat. Tetapkan populasi evaluasi, ukuran sampel, set pengujian, pencatatan event, dan penyebut sebelum menafsirkan hasil. Minimalkan telemetri dan hindari perekaman konten mentah yang sensitif jika tidak diperlukan.

**North Star Metric yang disetujui (PV-D09): Aktivitas Wawancara Bermakna — penilaian setelah wawancara.** Mengikuti revisi Pemilik Produk dalam [Daftar Keputusan](supporting/product-vision/Decision-Register.md), penilaian dilakukan satu kali setelah pengguna selesai menjalani setiap sesi wawancara yang menggunakan GoTalk secara berwenang. Aktivitas dinyatakan selesai ketika sesi wawancara berakhir. Penilaian mengukur apakah pengguna merasa terbantu oleh GoTalk selama sesi tersebut. Hasil kelulusan, keberhasilan wawancara, dan hasil perekrutan tidak termasuk dalam pengukuran PV-D09. Tidak ada penilaian rutin pada awal bulan.

Penghitungan tetap menggunakan jumlah pengguna unik per minggu yang menyelesaikan setidaknya satu sesi wawancara dan menyatakan bahwa GoTalk membantu mereka selama sesi tersebut. Setiap pengguna dihitung maksimal satu kali per minggu meskipun mengikuti beberapa sesi. Penilaian dikaitkan dengan sesi yang dinilai; penilaian ulang atas sesi yang sama tidak menambah hitungan. Pengguna yang belum memberikan penilaian belum masuk hitungan dan dibedakan dari pengguna yang menyatakan tidak terbantu. Lacak tingkat respons penilaian secara terpisah agar cakupan pengukuran terlihat. Aktivitas persiapan dan latihan tetap dapat dipantau sebagai metrik pendukung. Format pertanyaan, pemicu penilaian, dan aturan pencatatan periode untuk respons yang tertunda dirinci dalam PRD.

PV-D10 menyetujui bahwa target keberhasilan ditetapkan setelah benchmark tersedia. Angka berikut tetap merupakan hipotesis validasi dan skenario uji yang direncanakan, dengan hasil yang belum diukur.

| ID | Metrik | Definisi | Target validasi yang diusulkan |
|---|---|---|---|
| SM-01 | Aktivasi | Pengguna baru yang memenuhi syarat dan menyelesaikan aktivitas nilai pertama / seluruh pengguna baru yang memenuhi syarat | Tetapkan baseline dalam closed beta; belum ada target |
| SM-02 | Persepsi kegunaan | Saran yang dinilai berguna / seluruh saran yang dinilai; laporkan cakupan | Minimal 80% sebagai hipotesis |
| SM-03 | Penyelesaian tugas | Peserta yang menyelesaikan persiapan atau simulasi tanpa kegagalan kritis / peserta yang mencoba | Minimal 90% dalam pengujian usability terkontrol, bersifat sementara |
| SM-04 | Precision/recall deteksi pertanyaan | Deteksi benar / seluruh deteksi; deteksi benar / seluruh pertanyaan berlabel | Tetapkan benchmark berdasarkan bahasa, noise, dan jenis pertanyaan lanjutan |
| SM-05 | Waktu menuju saran berguna pertama | Dari akhir pertanyaan sampai petunjuk bermakna pertama ditampilkan; p50 dan p95 | Eksplorasi p50 <= 3 detik; p95 belum ditentukan setelah M0 |
| SM-06 | Grounding faktual | Klaim pribadi terverifikasi / seluruh klaim spesifik kandidat yang dievaluasi | Target 100% pada benchmark terkontrol; klaim yang dibuat-buat diperlakukan sebagai cacat kritis |
| SM-07 | Keandalan sesi | Sesi yang berakhir tanpa gangguan kritis / seluruh sesi yang dimulai dan memenuhi syarat | Tetapkan baseline dalam M0 dan beta |
| SM-08 | Biaya per sesi | Total biaya AI/layanan variabel dibagi jumlah sesi, dipisahkan berdasarkan durasi/mode; laporkan p50/p95 | Tetapkan anggaran dalam P01-04; ukur dalam M0 |
| SM-09 | Otorisasi perekaman dan kontrol berhenti | Skenario yang lulus / seluruh kasus uji yang berlaku | 100% skenario otorisasi/kontrol berhenti terkontrol wajib lulus sebelum rilis terkait |
| SM-10 | Hasil pembelajaran | Perubahan rubric jawaban simulasi terstruktur dan spesifik peran antara tugas yang sebanding | Tetapkan baseline setelah scope latihan divalidasi |
| SM-11 | Nilai berulang | Pengguna yang menyelesaikan aktivitas nilai lain selama jendela pencarian kerja aktif / cohort pengguna yang diaktifkan dan memenuhi syarat | Tetapkan baseline cohort |
| SM-12 | Konversi berbayar dan margin kontribusi | Pengguna berbayar / cohort uji coba yang memenuhi syarat; (pendapatan bersih - biaya variabel) / pendapatan bersih | Rancang pengukuran dalam P01-04; tetapkan baseline setelah uji harga ketika aplikasi tersedia |

Metrik dapat saling bertentangan: jawaban yang lebih cepat dapat mengurangi akurasi; sesi yang lebih panjang dapat meningkatkan engagement dan biaya. Kebenaran, otorisasi, privasi, dan batas biaya adalah guardrail, bukan hal yang dapat dikorbankan demi engagement yang lebih baik. Pengukuran manfaat pascawawancara mengikuti penilaian pengguna terhadap GoTalk, tanpa memasukkan hasil wawancara atau perekrutan.

## 11. Arah jangka panjang

- Horizon 1: membuktikan konsep produk dan kelayakan teknis alur yang sempit; roadmap M0–M2.
- Horizon 2: memperdalam latihan, evaluasi, dan nilai berulang berdasarkan riset; rujukan awal roadmap M3. Keputusan cakupan MVP-D01 pada PV-R08 memasukkan latihan AI lengkap serta analitik perkembangan sejak MVP; urutan pembangunan lokal perlu diselaraskan pada P01-07 tanpa mengubah roadmap Notion otomatis.
- Horizon 3: validasi komersial, distribusi aman, penggunaan, dan penagihan; roadmap M4–M5.
- Horizon 4: mempertimbangkan platform tambahan, pemrosesan offline, penawaran institusi, dan fitur karier yang lebih luas hanya setelah validasi; roadmap M6.

Horizon tersebut disetujui sebagai arah jangka panjang. Tanggal, anggaran, dan komitmen rilis ditetapkan secara terpisah. Roadmap saat ini membedakan MVP fungsional (M2) dan kesiapan komersial (M4–M5).

## 12. Daftar keputusan produk

Ringkasan berikut mengikuti [Daftar Keputusan](supporting/product-vision/Decision-Register.md) sebagai sumber keputusan utama. PV-D01–PV-D10 disetujui oleh Pemilik Produk pada 3 Desember 2026; rincian persetujuan tercatat pada PV-R01 di [Log Peninjauan](supporting/product-vision/Review-Log.md).

PV-D09 mengikuti revisi terbaru pada PV-R02. Keputusan lainnya tetap mengikuti PV-R01.

| ID | Keputusan | Keputusan yang Disetujui | Status |
|---|---|---|---|
| PV-D01 | Identitas produk | Copilot Wawancara AI | Disetujui |
| PV-D02 | Fokus pengembangan awal | Asistensi Langsung terlebih dahulu dengan penggunaan berwenang dan persiapan dasar | Disetujui |
| PV-D03 | Target pengguna utama | Lulusan baru / pencari kerja awal karier | Disetujui |
| PV-D04 | Pasar geografis | Indonesia sebagai pasar awal | Disetujui |
| PV-D05 | Dukungan bahasa | Bahasa Indonesia dan Inggris | Disetujui |
| PV-D06 | Platform awal | Web-first dengan latihan di GoTalk dan asistensi berizin di Google Meet. Chrome di Windows menjadi target uji pertama. | Disetujui melalui PV-R71 |
| PV-D07 | Format output AI | Jawaban Hibrida | Disetujui |
| PV-D08 | Segmentasi bisnis | B2C | Disetujui |
| PV-D09 | North Star Metric | Aktivitas Wawancara Bermakna — penilaian setelah wawancara | Disetujui |
| PV-D10 | Target keberhasilan | Target yang diusulkan menunggu benchmark | Disetujui |

Penggunaan berwenang, tidak mengarang, dan privasi adalah batasan keselamatan, bukan opsi yang dapat dilanggar. Implementasi detailnya masih harus ditentukan dan divalidasi.

Catatan pendukung perencanaan:

- [Daftar Keputusan](supporting/product-vision/Decision-Register.md)
- [Daftar Asumsi](supporting/product-vision/Assumption-Register.md)
- [Log Peninjauan](supporting/product-vision/Review-Log.md)

Tindak lanjut setelah persetujuan: gunakan [Cakupan Produk MVP](Product-Scope-MVP.md) yang telah Disetujui pada P01-03 sebagai acuan biaya, risiko, PRD, dan roadmap; rinci persyaratan serta Jawaban Hibrida dalam PRD, termasuk skala/bobot/rubrik dan mekanisme data yang belum ditetapkan. Uji hipotesis pasar serta target pengguna setelah aplikasi tersedia sesuai PV-R04/PV-R05, lengkapi aturan operasional PV-D09, dan tetapkan target setelah bukti tersedia sesuai PV-D10. Fokus riset tetap masalah pengguna, konteks lulusan baru Indonesia, dan keterbacaan Jawaban Hibrida. Arsitektur serta harga komersial ditetapkan pada tahap terkait, bukan otomatis oleh persetujuan P01-03.

## 13. Dependency, persetujuan, dan langkah berikutnya

Dokumen ini tidak memiliki deliverable upstream wajib. Dokumen ini menjadi masukan untuk Market-Competitor-Analysis.md, Product-Scope-MVP.md, AI-Cost-and-Business-Model.md, Risk-Register.md, PRD-Master-GoTalk.md, dan Product-Roadmap.md. ADR P02 harus menelusuri kebutuhan yang telah disetujui, bukan menyimpulkan mandat teknis dari draf ini.

Checklist persetujuan berdasarkan instruksi Pemilik Produk:

- [x] Identitas produk dan rumusan masalah inti disetujui sebagai arah produk dan dasar riset.
- [x] Mode produk dan prioritas awal disetujui melalui PV-D02.
- [x] Target pengguna ditetapkan; hipotesis PS-001–PS-009 dan kecocokan pasar tetap memerlukan validasi langsung setelah aplikasi tersedia sesuai PV-R04.
- [x] Proposisi nilai disetujui sebagai arah produk; manfaat dan pembeda tetap hipotesis yang perlu diuji.
- [x] Prinsip dan batasan produk disetujui.
- [x] Arah metrik disetujui; rincian operasional pengukuran dan target yang belum divalidasi tetap ditandai.
- [x] PV-D01–PV-D10 memiliki keputusan final, tanggal, dan pemberi persetujuan di Daftar Keputusan.
- [x] Persetujuan versi 1.0.0 dicatat pada 3 Desember 2026 oleh Pemilik Produk melalui entri PV-R01.
- [x] Revisi PV-D09 pada versi 1.1.0 dicatat pada 3 Desember 2026 berdasarkan instruksi Pemilik Produk melalui entri PV-R02.
- [x] Pemilik Produk menginstruksikan penutupan P01-01; 16 hipotesis awal dicatat sebagai Belum Divalidasi dan P01-02 dimulai melalui PV-R03.
- [x] Hasil P01-02 Disetujui dan task ditutup melalui PV-R04; riset langsung ditunda sampai aplikasi tersedia, tanpa mengubah status validasi hipotesis.
- [x] Urutan validasi diselaraskan melalui PV-R05: bukti langsung pengguna bukan prasyarat persetujuan final fase P01; rencana validasi dan hipotesis yang belum teruji tetap harus terlihat.

Versi 1.4.0 disetujui untuk perubahan platform melalui PV-R71. Fase P01 selesai melalui PV-R70. Pengujian platform web berlanjut pada P02 dan M0. Seluruh 16 hipotesis masih berstatus Belum Divalidasi.

### 13.1 Urutan perencanaan, pengembangan, dan validasi

Urutan berikut menggantikan syarat lama bahwa validasi pasar langsung harus selesai sebelum persetujuan final fase P01:

1. **Lengkapi perencanaan P01-03–P01-07.** Gunakan arah yang disetujui, riset publik P01-02, dan asumsi yang diberi label Belum Divalidasi. P01-04 menyusun perkiraan biaya dan model bisnis sementara, bukan mengklaim harga atau kemauan membayar sudah terbukti.
2. **Tinjau dan setujui fase P01 melalui P01-08.** Penyelesaian dokumen perencanaan, pencatatan risiko/asumsi, rencana tindak lanjut validasi, serta persetujuan eksplisit Pemilik Produk tetap diperlukan. Hasil riset langsung pengguna bukan prasyarat penutupan fase ini; persetujuan perencanaan tidak sama dengan validasi pasar atau izin rilis.
3. **Kembangkan aplikasi melalui tahap terkait sampai aplikasi tersedia.** Perubahan urutan ini bukan instruksi memulai implementasi atau persetujuan arsitektur. Pengujian teknis, keamanan, privasi, dan otorisasi penggunaan tetap mengikuti kriteria pada tahap terkait; tidak dihapus atau ditunda oleh penundaan riset pengguna.
4. **Laksanakan riset langsung setelah aplikasi tersedia.** Gunakan rencana [P01-02 bagian 8](Market-Competitor-Analysis.md#8-rencana-validasi-pengguna) dengan responden lulusan baru perguruan tinggi di Indonesia yang belum pernah mengikuti wawancara kerja. Fokus pada masalah pengguna, konteks lulusan baru Indonesia, dan keterbacaan Jawaban Hibrida. Jumlah peserta, kanal, jadwal, dan kriteria kesiapan aplikasi tetap belum ditetapkan.
5. **Tindak lanjuti bukti wawancara nyata dan keputusan produk.** PV-A08 serta cakupan respons nyata PV-A16 menunggu pengalaman wawancara yang relevan. Simulasi tidak dihitung sebagai wawancara nyata dalam PV-D09; penilaian manfaat tetap setelah setiap wawancara berwenang selesai, tanpa hasil kelulusan. Perbarui asumsi sesuai bukti dan ajukan revisi produk untuk persetujuan, bukan mengubah keputusan otomatis.

Rencana ini menjadi acuan untuk dokumen roadmap lokal ketika dibuat pada P01-07. Pembaruan saat ini hanya pada dokumentasi workspace; roadmap Notion dan repository GitHub tidak diubah.

## 14. Riwayat perubahan

| Versi | Tanggal | Perubahan | Status |
|---|---|---|---|
| 0.1.0 | 2026-12-01 | Draf visi awal berdasarkan roadmap, dengan alternatif yang diusulkan, hipotesis, metrik, dan keputusan terbuka | Draf |
| 1.0.0 | 2026-12-03 | Pemilik Produk menyetujui seluruh Visi Produk dan PV-D01–PV-D10; narasi disinkronkan dengan register terbaru, termasuk target lulusan baru, alternatif ASEAN, dan definisi kelulusan serta jadwal penilaian PV-D09; hipotesis tetap belum divalidasi. Rujukan persetujuan: PV-R01 | Disetujui |
| 1.1.0 | 2026-12-03 | Merevisi PV-D09 sesuai instruksi Pemilik Produk: penilaian hanya setelah wawancara, mengukur manfaat GoTalk yang dirasakan pengguna, tanpa hasil kelulusan atau keberhasilan wawancara dan tanpa penilaian awal bulan. Rujukan: PV-R02 | Disetujui |
| 1.1.1 | 2026-12-03 | Menutup P01-01 sebagai Selesai atas instruksi Pemilik Produk; menghubungkan 16 hipotesis awal dan dokumen P01-02. Keputusan produk tidak berubah. Rujukan: PV-R03 | Disetujui |
| 1.1.2 | 2026-12-03 | Menyinkronkan status penutupan P01-02 dan referensi riset setelah aplikasi tersedia sesuai PV-R04; keputusan PV-D01–PV-D10 serta pengukuran PV-D09 tidak berubah. Kesesuaian urutan validasi dan persetujuan final fase masih perlu diputuskan | Disetujui |
| 1.2.0 | 2026-12-03 | Menyelaraskan urutan melalui PV-R05: persetujuan final P01 mendahului pengembangan dan riset langsung setelah aplikasi tersedia; menghapus bukti pengguna sebagai prasyarat penutupan P01 dan menyelaraskan ketergantungan P01-04. Keputusan produk dan status 16 hipotesis tidak berubah | Disetujui |
| 1.2.1 | 2026-12-03 | Menyinkronkan referensi dimulainya P01-03 melalui PV-R06; dokumen cakupan Draf dan rincian kemampuan belum disetujui. Keputusan produk, urutan validasi, dan status task P01-01 tidak berubah | Disetujui |
| 1.2.2 | 2026-12-04 | Menyinkronkan MVP-D01–MVP-D05 melalui PV-R07: profil dengan PDF pelengkap, ringkas utama/panjang saat dibutuhkan, dan analisis otomatis kualitas jawaban bersama penilaian manfaat. Laporan lengkap menyusul; PV-D09 dan urutan validasi tidak berubah, P01-03 belum ditutup | Disetujui |
| 1.3.0 | 2026-12-04 | Menyinkronkan konfirmasi PV-R08: latihan AI lengkap dan analitik perkembangan masuk MVP, pembayaran ditunda dari tiga opsi konfirmasi; laporan lengkap tetap menyusul. Prioritas PV-D02, metrik PV-D09, dan urutan validasi tidak berubah; P01-03 belum ditutup | Disetujui |
| 1.3.1 | 2026-12-04 | Menyinkronkan sepuluh aturan analitik MVP-D06/MVP-AN01–MVP-AN10 melalui PV-R09, termasuk minimum tiga sesi, retensi sampai dihapus, dan analisis ulang bersyarat tanpa menambah penyimpanan jawaban. PV-D09, status hipotesis, dan urutan validasi tidak berubah; P01-03 belum ditutup | Disetujui |
| 1.3.2 | 2026-12-04 | Menyinkronkan persetujuan seluruh Cakupan Produk MVP v1.0.0 dan penutupan P01-03 melalui PV-R10. Cakupan, PV-D09, hipotesis, serta urutan validasi tidak berubah; P01-04 tetap Direncanakan | Disetujui |
| 1.3.3 | 2026-12-04 | Menyinkronkan dimulainya P01-04 melalui PV-R11; arah dan keputusan produk tetap berlaku | Disetujui |
| 1.4.0 | 2026-12-08 | Revisi PV-D06 menjadi web-first dengan latihan dan Google Meet sebagai cakupan awal melalui PV-R71. | Disetujui |
