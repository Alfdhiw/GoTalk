---
document_id: GOTALK-P01-05
title: Daftar Risiko — GoTalk
version: 1.0.1
status: Disetujui
task_status: Selesai
approved_at: 2026-12-08
completed_at: 2026-12-07
started_at: 2026-12-06
owner: Pemilik Produk
dependencies:
  - Product-Vision.md
  - Market-Competitor-Analysis.md
  - Product-Scope-MVP.md
  - AI-Cost-Business-Model.md
---

# Daftar Risiko — GoTalk

Peninjauan dimulai melalui PV-R33 setelah Pemilik Produk menyetujui penutupan P01-04. Probabilitas dan dampak di bawah ini adalah penilaian awal. Pemilik Produk menjadi penanggung jawab awal RISK-01 hingga RISK-08 selama uji coba GoTalk, termasuk pemantauan dan tindak lanjut. Disetujui melalui PV-R44.

| ID | Risiko | Probabilitas | Dampak | Mitigasi usulan | Kriteria evaluasi |
|---|---|---|---|---|---|
| RISK-01 | Asistensi dipakai tanpa izin wawancara | Sedang | Tinggi | Sebelum setiap sesi wawancara langsung, pengguna wajib mengonfirmasi bahwa asistensi AI diizinkan untuk wawancara tersebut. Tanpa konfirmasi, sesi langsung tidak dapat dimulai dan mode latihan tetap tersedia. Disetujui melalui PV-R34. | Uji konfirmasi pada setiap sesi baru, pemblokiran sesi langsung tanpa konfirmasi, dan ketersediaan mode latihan |
| RISK-02 | Audio atau data CV diproses di luar tujuan atau masa simpan yang disetujui | Sedang | Tinggi | Batasi data yang diproses dan tetapkan alur persetujuan, retensi serta penghapusan | Petakan aliran data dan uji penghapusan beserta batas retensinya |
| RISK-03 | Jawaban AI mengarang pengalaman kandidat | Sedang | Tinggi | Dasarkan jawaban pada fakta kandidat dan tampilkan saat konteks tidak cukup | Uji pertanyaan yang membutuhkan pengalaman yang tidak tercantum |
| RISK-04 | Latensi, audio perangkat, akurasi transkripsi atau deteksi pertanyaan mengganggu sesi | Tinggi | Tinggi | Uji audio, transkripsi dan deteksi pada perangkat serta kondisi jaringan yang berbeda | Catat latensi per tahap, pertanyaan terlewat dan saran keliru saat pilot |
| RISK-05 | Pemakaian 1 Month Pass melebihi pendapatan dan dana tambahan | Sedang | Tinggi | Pantau biaya aktual dan proyeksi serta gunakan aturan penahanan PV-R32 | Tinjau biaya per pembeli dan evaluasi PV-R27–PV-R30 sebelum memperluas penjualan |
| RISK-06 | Gangguan penyedia atau kebocoran kunci API menghentikan layanan atau memicu biaya tambahan | Sedang | Tinggi | Kelola kunci melalui layanan server dan siapkan prosedur pencabutan serta pemulihan | Uji pembatasan akses kunci dan simulasi gangguan penyedia |
| RISK-07 | Pengguna enggan membayar atau memperpanjang | Sedang | Tinggi | Uji penawaran pada gelombang awal dan kumpulkan alasan pengguna | Catat pembelian pertama, perpanjangan dan alasan pengguna |
| RISK-08 | Fitur komersial memperluas cakupan MVP sebelum pengalaman inti teruji | Sedang | Sedang | Tinjau perubahan terhadap cakupan yang disetujui dan lacak fitur lanjutan di roadmap | Cocokkan backlog MVP dengan dokumen cakupan saat review |

## RISK-02 — Retensi data wawancara langsung

Dalam mode wawancara langsung, audio mentah digunakan sementara untuk transkripsi dan transkrip lengkap digunakan selama sesi sebagai konteks AI. Keduanya dihapus otomatis saat sesi berakhir. Jika riwayat sesi disimpan, isinya hanya tanggal dan durasi. Ketentuan retensi penyedia transkripsi perlu diperiksa sebelum penerapan. Aturan ini disetujui melalui PV-R35.

Untuk cakupan web awal, uji bahwa GoTalk memproses audio yang diperlukan saja, berhenti saat izin berbagi berakhir, serta menahan audio dari sumber yang keliru. Periksa bahwa trek video tidak digunakan, dikirim atau disimpan. Rujukan platform PV-R71.

## RISK-02 — Data CV

File CV asli dihapus otomatis setelah informasi relevan berhasil diekstrak. Pengguna dapat meninjau, mengedit, dan menghapus profil hasil ekstraksi. Keputusan ini disetujui melalui PV-R36.

## RISK-03 — Jawaban berdasarkan fakta kandidat

Jika informasi kandidat belum cukup, GoTalk harus menyatakan bahwa informasi yang dibutuhkan belum tersedia. GoTalk boleh menawarkan kerangka jawaban yang diisi pengguna dengan pengalaman sendiri. Klaim tentang pengalaman kandidat harus berdasarkan fakta yang tersedia. Disetujui melalui PV-R37.

Uji dengan pertanyaan tentang pengalaman yang tidak tercantum dalam profil. GoTalk harus menyatakan keterbatasan informasi dan membiarkan pengguna mengisi pengalaman sendiri jika menyediakan kerangka.

## RISK-04 — Gangguan audio dan transkripsi

Saat audio terputus atau pertanyaan tidak terbaca dengan jelas, GoTalk menampilkan status gangguan dan menahan saran jawaban sampai pertanyaan dapat dibaca kembali. Panggilan wawancara tetap berjalan. Disetujui melalui PV-R38.

Uji putus audio dan pertanyaan yang tidak terbaca. Pastikan status muncul, saran ditahan hingga pertanyaan terbaca kembali, dan panggilan tetap berjalan.

Untuk M0, uji izin audio tab Google Meet dan mikrofon di Chrome pada Windows. Catat apakah audio panggilan tetap terdengar saat penangkapan aktif, serta dampak gangguan dan latensi terhadap tampilan saran.

## RISK-05 — Pemantauan biaya 1 Month Pass

Selama gelombang berbayar pertama 1 Month Pass, GoTalk memeriksa biaya AI aktual dan proyeksi biaya hingga akhir masa aktif setiap hari. Jika proyeksi melampaui dana tersedia, ikuti aturan penahanan pembelian dan perpanjangan PV-R32. Disetujui melalui PV-R39.

## RISK-06 — Gangguan penyedia AI

Saat penyedia AI mengalami gangguan, GoTalk menampilkan status bahwa layanan AI sedang tidak tersedia dan menghentikan saran sementara. Panggilan wawancara tetap berjalan. Disetujui melalui PV-R40.

Uji dengan menyimulasikan penyedia AI tidak tersedia saat sesi berjalan. Pastikan status muncul, saran dihentikan sementara, dan panggilan tetap berjalan.

## RISK-06 — Kunci API saat uji coba

Untuk uji coba, kunci API utama GoTalk hanya dapat diakses oleh layanan server yang berwenang. Klien web dapat menerima token sementara jika didukung penyedia. Jika kunci utama diduga bocor, segera cabut dan ganti sebelum layanan AI yang terdampak diaktifkan kembali. Pilihan produk penyimpanan kunci dan penyedia AI tetap terbuka. Disetujui melalui PV-R41.

## RISK-07 — Minat membeli dan memperpanjang

Peserta yang memilih tidak membeli atau tidak memperpanjang dapat memberikan satu alasan singkat secara opsional. Gunakan jawaban untuk memahami apakah keputusan mereka dipengaruhi harga, manfaat produk, atau berakhirnya proses rekrutmen. Disetujui melalui PV-R42.

## RISK-08 — Perluasan cakupan MVP

Fitur komersial baru masuk backlog setelah uji coba pengalaman inti GoTalk, kecuali Pemilik Produk menyetujui perubahan cakupan MVP secara eksplisit. Disetujui melalui PV-R43.

## Prioritas review

Tinjau izin wawancara, aliran data kandidat, dan pencegahan jawaban rekaan terlebih dahulu. Untuk setiap risiko berdampak tinggi, tetapkan tindakan saat risiko terjadi, dan bukti bahwa mitigasi bekerja.

## Persetujuan

Pemilik Produk menyetujui Daftar Risiko dan menutup P01-05. P01-06 dimulai dengan draf PRD Master GoTalk v0.1.0. Keputusan tercatat sebagai PV-R45. Pengujian mitigasi dan pemantauan risiko dilanjutkan selama pengembangan dan uji coba.

Versi 1.0.1 menyelaraskan pengujian risiko audio browser dan istilah klien web dengan PV-R71 pada 8 Desember 2026.
