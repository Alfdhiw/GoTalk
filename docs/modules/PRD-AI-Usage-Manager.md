---
document_id: PRD-M12
title: PRD AI Usage Manager GoTalk
version: 1.0.0
status: Disetujui
approved_at: 2026-12-20
owner: Pemilik Produk
phase: P03
---

# PRD-M12 — AI Usage Manager

Server memeriksa kelayakan kuota dan ketersediaan anggaran sebelum aktivasi sesi. M12 mengotorisasi setiap operasi berbayar termasuk percobaan ulang dan fallback. M10 menjalankan operasi dan melaporkan penggunaan tiap percobaan. Pengukuran dimulai sejak M0.

## Keputusan produk

| ID | Persyaratan yang disetujui |
|---|---|
| AUM-D01 | Batasi seluruh pengeluaran tunai pilot pada Rp500.000 per bulan. Prioritaskan penyelesaian sesi aktif melalui reservasi. Tahan sesi baru yang melampaui dana tersedia. |
| AUM-D02 | Administrator dapat mengubah batas melalui konfigurasi server. Catat nilai lama dan baru, waktu, pelaksana dan alasan. Perubahan memerlukan tindakan administrator. |
| AUM-D03 | Gunakan alokasi awal bulanan pada tabel anggaran. Hindari biaya ganda untuk komponen dalam paket server. Catat pembayaran domain tahunan penuh pada bulan pembelian dan sesuaikan alokasi. |
| AUM-D04 | Gunakan Rp400.000 untuk operasi normal dan Rp100.000 sebagai cadangan untuk kurs, kenaikan tarif, kejadian tak terduga, gangguan dan penyelesaian sesi aktif. Pemakaian cadangan untuk sesi baru memerlukan keputusan administrator. |
| AUM-D05 | Gunakan bulan kalender Asia/Jakarta, mulai pukul 00.00 WIB tanggal satu hingga sebelum awal bulan berikutnya. Pergantian periode hanya memperbarui anggaran operasional. |
| AUM-D06 | Periksa dan reservasi biaya secara atomik pada setiap permintaan sesi. Sertakan biaya terpakai, kewajiban tersisa dan estimasi sesi baru. Periksa ulang pada permintaan berikutnya, termasuk pada bulan yang sama. |
| AUM-D07 | Gunakan estimasi konservatif berdasarkan hasil M0 dan durasi maksimal yang masih tersedia. Hitung masing-masing aliran STT, saran, klasifikasi, ringkasan, pertanyaan latihan, analisis akhir dan retry sesuai mode serta izin. |
| AUM-D08 | Saat sesi berakhir, lepaskan sisa reservasi setelah memperhitungkan biaya aktual dan tagihan tertunda. Lepaskan reservasi persiapan yang dibatalkan dengan memperhitungkan biaya yang sudah timbul. |
| AUM-D09 | Jika biaya melebihi perkiraan, gunakan dana normal tersedia lalu cadangan penyelesaian sesi. Kurangi aktivitas tambahan, tahan sesi baru dan beri peringatan. Saat seluruh dana terikat, blokir komitmen tambahan. Jelaskan gangguan dan evaluasi kompensasi jika layanan terhenti. |
| AUM-D10 | Catat token input, output, cache, reasoning bila dilaporkan, total, penyedia, model, fitur, jumlah retry, estimasi dan biaya terverifikasi. Ikuti kategori tarif penyedia agar token yang sudah tercakup tidak dijumlahkan dua kali. |
| AUM-D11 | Ukur durasi Meet dan mikrofon secara terpisah, termasuk pembulatan tagihan dan koneksi ulang. Dua aliran kontinu selama 30 menit menghasilkan 60 menit aliran dengan pemakaian waktu pengguna 30 menit. |
| AUM-D12 | Gunakan klasifikasi USG-01 hingga USG-12 di bawah. Catat satu biaya per percobaan dengan penanda fitur tambahan untuk operasi gabungan. |
| AUM-D13 | Versikan tarif menurut penyedia, model, mata uang, satuan, tarif, tanggal berlaku dan status. Terapkan versi yang berlaku saat permintaan terjadi. |
| AUM-D14 | Perbarui kurs referensi secara berkala melalui administrator. Gunakan margin pengaman awal 5% untuk perencanaan, kemudian cocokkan dengan tagihan aktual. |
| AUM-D15 | Aktifkan kuota gratis sekali per akun terverifikasi yang memenuhi syarat. Berikan satu wawancara hingga 30 menit dan dua latihan dengan total 20 menit. Sisa hak berlaku sampai habis tanpa pembaruan bulanan. |
| AUM-D16 | Potong kuota sekali pada aktivasi sesuai M08. Persiapan, unggah CV, uji lokal dan kegagalan sebelum aktivasi menjaga kuota utuh. Reconnect dan perpindahan perangkat melanjutkan sesi yang sama. |
| AUM-D17 | Saat wawancara diakhiri, sisa waktu sesi hangus. Tampilkan durasi tersisa dan konsekuensi pada modal dengan pilihan **Lanjutkan sesi** dan **Akhiri sesi**. |
| AUM-D18 | Hitung latihan per detik. Sesi baru mensyaratkan jatah sesi dan waktu aktif yang keduanya masih tersedia. Tampilkan kedua nilai dan kelayakan mulai. |
| AUM-D19 | Evaluasi kompensasi berdasarkan penyebab dan dampak. Gangguan GoTalk atau penyedia yang terverifikasi dapat memenuhi syarat. Internet pengguna mengikuti M08. Penutupan sengaja dan penolakan mikrofon opsional tidak memenuhi syarat. |
| AUM-D20 | Berikan kompensasi otomatis hanya jika sesi aktif, gangguan terverifikasi membuat sesi tidak dapat dipakai atau dilanjutkan, penggunaan efektif maksimal dua menit dan belum ada saran tampil atau aktivitas latihan bermakna sesuai mode. Keheningan pewawancara saja tidak cukup. Tinjau kasus manfaat sebagian secara manual. |
| AUM-D21 | Untuk penggantian penuh, berikan satu wawancara pengganti hingga 30 menit atau kembalikan satu jatah latihan beserta waktu aktif yang terpotong. Cegah kompensasi berulang untuk insiden sesi yang sama. Pilot menggunakan hak layanan sebagai kompensasi. |
| AUM-D22 | Gunakan verifikasi email, pembatasan pendaftaran dan pengiriman ulang verifikasi, CAPTCHA adaptif, pemeriksaan pola serta tinjauan manual. Tunda verifikasi telepon. |
| AUM-D23 | Untuk mencegah klaim gratis berulang, gunakan penanda HMAC email ternormalisasi dengan kunci rahasia server selama 90 hari sejak penghapusan akun. Batasi pemeriksaan pada kelayakan klaim yang sudah pernah diberikan. Setelah kedaluwarsa, hapus penanda dan gunakan kebijakan kelayakan saat itu. Perlakukan sebagai data pseudonim. Tinjau dasar pemrosesan, retensi dan pemberitahuan sesuai M11 sebelum pilot. |
| AUM-D24 | Izinkan beberapa akun pada IP bersama. Gunakan IP sebagai salah satu sinyal. Pemblokiran permanen memerlukan bukti tambahan dan jalur pemulihan. |
| AUM-D25 | Batasi satu sesi aktif dan satu panel pengendali per akun. Batasi permintaan serentak, abaikan permintaan usang dan cegah pemrosesan ganda. Uji jeda lima detik untuk **Deteksi pertanyaan terakhir** dan gunakan kembali saran yang masih sesuai. |
| AUM-D26 | Terapkan ambang peringatan pada tabel di bawah berdasarkan biaya terpakai dan reservasi tersisa. Periksa biaya sesi yang diminta sebelum menerima komitmen baru. |
| AUM-D27 | Tampilkan **Sesi gratis sementara tidak tersedia** ketika kapasitas anggaran terbatas. Jelaskan kuota tetap tersedia, dengan pilihan **Kembali ke Dashboard** dan **Coba lagi**. Batasi nominal operasional untuk administrator. |
| AUM-D28 | Pertahankan pendaftaran, verifikasi, pengelolaan profil dan lowongan, akses hasil terdahulu serta penghapusan data. Periksa biaya tambahan untuk operasi berbayar. |
| AUM-D29 | Sediakan monitoring internal MVP untuk batas, biaya aktual, estimasi tertunda, reservasi, cadangan, dana tersedia, pengguna aktif, jumlah wawancara dan latihan serta rincian komponen. |
| AUM-D30 | Pantau biaya per wawancara, latihan, pengguna aktif, pertanyaan dan menit STT, konsumsi token, biaya retry, kegagalan dan kompensasi, pengeluaran harian dan bulanan, pemanfaatan anggaran serta proyeksi akhir bulan. |
| AUM-D31 | Gunakan dashboard dan email administrator untuk ambang peringatan, lonjakan, proyeksi melampaui batas, kegagalan pencatatan dan penghentian karena biaya. Cegah notifikasi berulang untuk kondisi yang sama. |
| AUM-D32 | Kelola status Reserved, Estimated dan Reconciled. Rekonsiliasi harian bila laporan tersedia dan tinjau pada akhir bulan. Pertahankan nilai estimasi sampai laporan dapat dicocokkan. |
| AUM-D33 | Jika pencatatan gagal, tahan biaya baru yang tidak dapat diverifikasi. Gunakan hanya reservasi aktif yang masih terverifikasi. Pertahankan estimasi konservatif, pulihkan catatan menggunakan identitas transaksi dan cegah duplikasi. |
| AUM-D34 | Ikuti M11 untuk catatan penggunaan terkait pengguna selama 90 hari, log operasional 30 hari dan keamanan 90 hari. Kelola statistik anonim efektif sesuai tujuan evaluasi bisnis. Tinjau pengecualian penghapusan akun dan tetapkan retensi transaksi sebelum penjualan. |
| AUM-D35 | Modelkan hak penggunaan berdasarkan jenis, jumlah, durasi, masa berlaku dan aturan aktivasi. MVP mengaktifkan wawancara gratis, latihan gratis dan kompensasi. Siapkan struktur untuk sesi satuan, ekstra, bulanan, pass dan promosi. |
| AUM-D36 | Evaluasi biaya rata-rata, pengguna dengan konsumsi tertinggi, menit transkripsi, dua aliran, analisis akhir, retry, dukungan dan kompensasi. Simulasikan pemakaian intensif 1 Month Pass Rp249.000 sebelum penjualan. |

## Anggaran dan reservasi

| Komponen | Alokasi awal | Porsi |
|---|---:|---:|
| Infrastruktur dan server | Rp150.000 | 30% |
| Deepgram | Rp125.000 | 25% |
| OpenAI | Rp75.000 | 15% |
| Database dan backup | Rp25.000 | 5% |
| Domain dan layanan pendukung | Rp25.000 | 5% |
| Cadangan | Rp100.000 | 20% |
| **Total** | **Rp500.000** | **100%** |

Hitung proyeksi dengan menjumlahkan pengeluaran terverifikasi, estimasi yang masih menunggu tagihan, komitmen tersisa untuk operasional dan sesi aktif, serta estimasi sesi baru. Setiap rupiah hanya masuk satu kelompok. Ketika pemakaian berubah menjadi biaya, kurangi reservasi terkait. Saat rekonsiliasi, ganti estimasi dengan nilai terverifikasi.

Contoh simulasi dengan biaya Rp350.000 dan komitmen tersisa Rp25.000. Permintaan Rp15.000 menghasilkan proyeksi Rp390.000 dan menyisakan Rp10.000 dana normal. Permintaan kedua senilai Rp15.000 menghasilkan proyeksi Rp405.000 sehingga ditahan sampai dana mencukupi atau administrator membuka sebagian cadangan.

| Ambang | Nominal pada batas awal | Tindakan |
|---|---:|---|
| Di bawah 50% | Di bawah Rp250.000 | Normal |
| 50% | Rp250.000 | Informasi |
| 70% | Rp350.000 | Peringatan administrator |
| 80% | Rp400.000 | Tahan komitmen sesi baru di luar dana normal kecuali cadangan dibuka |
| 90% | Rp450.000 | Peringatan kritis |
| 100% | Rp500.000 | Blokir komitmen tambahan |

## Klasifikasi penggunaan

| Kode | Operasi | Kode | Operasi |
|---|---|---|---|
| USG-01 | Transkripsi Meet | USG-07 | Terjemahan |
| USG-02 | Transkripsi kandidat | USG-08 | Pertanyaan latihan |
| USG-03 | Transkripsi latihan | USG-09 | Analisis akhir |
| USG-04 | Pembuatan saran | USG-10 | Pemrosesan CV |
| USG-05 | Klasifikasi pertanyaan | USG-11 | Retry dan fallback |
| USG-06 | Ringkasan konteks | USG-12 | Benchmark dan pengujian |

## Skenario pengujian

Seluruh 24 skenario menunggu pengujian. Gunakan data simulasi dan catatan tagihan acuan. Catat selisih serta metrik yang belum tersedia.

| ID | Tahap | Skenario dan hasil yang diperiksa |
|---|---|---|
| AUM-T01 | M0 | Cocokkan token input dan output dengan laporan percobaan. |
| AUM-T02 | M0 | Uji cache dan reasoning yang termasuk kategori lain. Verifikasi biaya tunggal. |
| AUM-T03 | M0 | Uji satu aliran dengan pembulatan durasi sesuai penyedia. |
| AUM-T04 | M0 | Uji dua aliran 30 menit dan mikrofon aktif sebagian. Periksa durasi tagihan dan waktu sesi pengguna 30 menit. |
| AUM-T05 | M0 | Batalkan dan ulangi permintaan. Periksa biaya setiap percobaan yang ditagih. |
| AUM-T06 | M0 | Gabungkan terjemahan dan saran. Pastikan satu biaya untuk dua fitur. |
| AUM-T07 | M0 | Cocokkan kelompok USG dan total dengan transaksi sumber. |
| AUM-T08 | M0 | Ganti tarif lalu verifikasi perhitungan historis tetap sesuai versi. |
| AUM-T09 | M0 | Uji kurs, margin 5% dan penggantian estimasi saat tagihan tersedia. |
| AUM-T10 | M0 | Cocokkan laporan terlambat dengan estimasi. Periksa rekonsiliasi berulang tanpa biaya ganda. |
| AUM-T11 | MVP | Ajukan dua sesi serentak saat dana cukup untuk satu. Periksa satu reservasi berhasil. |
| AUM-T12 | MVP | Akhiri sesi lebih awal. Dari Rp15.000 dengan biaya akhir Rp6.500 tanpa tagihan tertunda, lepaskan Rp8.500. |
| AUM-T13 | MVP | Lewati batas normal. Periksa pesan, pendaftaran terbuka, kuota utuh dan penerimaan kembali saat dana tersedia. |
| AUM-T14 | MVP | Uji penyelesaian sesi aktif, pemakaian cadangan dan pemblokiran biaya tambahan ketika batas penuh. |
| AUM-T15 | MVP | Ulangi verifikasi email. Pastikan kuota diberikan sekali. |
| AUM-T16 | MVP | Uji 7:30 pada latihan pertama sehingga tersisa satu sesi dan 12:30. Uji pula waktu atau jatah sesi habis. |
| AUM-T17 | MVP | Uji reconnect dan perpindahan perangkat. Periksa satu pemakaian kuota. |
| AUM-T18 | MVP | Bandingkan gangguan terverifikasi pada 2:00 dan 2:01, gangguan pengguna serta kondisi tanpa pertanyaan. Periksa keputusan kompensasi. |
| AUM-T19 | MVP | Ulangi laporan insiden yang sama. Verifikasi satu penggantian sesi atau pemulihan jatah dan menit. |
| AUM-T20 | MVP | Uji pendaftaran berulang, jaringan bersama, pembatasan verifikasi dan pemulihan akses. |
| AUM-T21 | MVP | Uji pendaftaran ulang setelah penghapusan sebelum dan sesudah masa penanda 90 hari. Periksa pembatasan akses dan penghapusan penanda. |
| AUM-T22 | MVP | Lewati tengah malam awal bulan WIB saat sesi aktif. Periksa kesinambungan reservasi, pencatatan biaya satu kali dan kuota tanpa pembaruan. |
| AUM-T23 | MVP | Putuskan layanan pencatatan. Verifikasi penahanan permintaan berisiko, reservasi sah dan pemulihan tanpa duplikasi. |
| AUM-T24 | MVP | Simulasikan ambang, lonjakan dan proyeksi berlebih. Cocokkan dashboard, email uji serta deduplikasi peringatan. |

## Paket revisi wireframe

- **Dashboard** — kartu kuota dan status kapasitas layanan gratis.
- **Interview Preparation dan Practice Preparation** — kelayakan layanan, sisa sesi dan durasi.
- **Live Interview Panel dan End Session Modal** — peringatan waktu dan konfirmasi sisa waktu yang hangus.
- **Session Result dan History** — status kompensasi, sesi terputus dan penggunaan sesi pengganti.
- **Register, Account Deletion dan FAQ** — pembatasan pendaftaran, kebijakan klaim ulang dan batas layanan gratis.
- **Internal Monitoring** — kelompok halaman administrator tersendiri untuk biaya, reservasi dan penggunaan.

## Acuan

[Biaya dan model bisnis](../product/AI-Cost-Business-Model.md) · [PRD Master](../product/PRD-Master-GoTalk.md) · [Interview Session](PRD-Interview-Session.md) · [AI Provider Manager](PRD-AI-Provider-Manager.md) · [Privacy and Consent](PRD-Privacy-and-Consent.md)
