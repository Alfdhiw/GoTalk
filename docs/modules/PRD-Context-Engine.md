---
document_id: PRD-M06
title: PRD Context Engine GoTalk
version: 1.0.0
status: Disetujui
approved_at: 2026-12-19
phase: P03
---
# PRD-M06 — Context Engine

Untuk setiap pertanyaan terkonfirmasi, server memilih fakta relevan berdasarkan sumber, izin sesi, dan anggaran AI. Saat pewawancara bertanya “Versi berapa?”, sistem dapat mengenali topik Laravel dari pertanyaan sebelumnya. Nomor versi hanya boleh masuk ke saran jika tersedia dari sumber yang diizinkan.

## Keputusan produk

| ID | Perilaku yang disetujui |
|---|---|
| CE-D01 | Kelola profil terkonfirmasi, konteks pekerjaan terpilih, percakapan terbaru dan ringkasan sesi. Pisahkan riwayat navigasi saran. |
| CE-D02 | Gunakan memori server pada M0. Evaluasi Redis jika pemulihan atau distribusi lintas server diperlukan. |
| CE-D03 | Mulai sesi baru dengan percakapan kosong dan muat profil serta pekerjaan pilihan pengguna. |
| CE-D04 | Prioritaskan fakta eksplisit, ucapan aktual yang diizinkan, CV ditinjau, portofolio terverifikasi dan konteks relevan. Lowongan menjelaskan pekerjaan. |
| CE-D05 | Tawarkan **Gunakan jawaban saya sebagai konteks saran AI** per sesi, bawaan nonaktif dan hanya tersedia saat mikrofon analisis aktif. Jawaban yang diterima setelah persetujuan boleh membantu memahami pertanyaan dari Meet. Pertanyaan wawancara tetap berasal dari tab Meet. |
| CE-D06 | Saat izin konteks dicabut, hentikan penggunaan ucapan untuk saran, keluarkan turunannya dari ringkasan, prompt dan cache yang dapat digunakan kembali. Batalkan hasil tertunda yang memakai konteks itu. Proses analisis hanya selama izin analisis berlaku. Pertahankan fakta yang memiliki sumber independen. |
| CE-D07 | Beri label terpisah pada saran AI dan jawaban aktual. Hanya ucapan aktual yang memenuhi izin dapat menjadi bukti percakapan kandidat. |
| CE-D08 | Simpan lima pertanyaan terbaru untuk pencarian konteks. Pilih hanya bagian relevan untuk prompt. |
| CE-D09 | Saat pertanyaan keenam masuk, keluarkan yang tertua. Ringkas bagian yang masih relevan dan diizinkan. |
| CE-D10 | Saat topik lama kembali, cari di ringkasan dan profil. Tandai rincian yang belum diketahui. |
| CE-D11 | Mulai dengan ringkasan terstruktur berbasis aturan. Uji LLM secara selektif di luar jalur utama bila ekstraksi belum memadai dan biaya tersedia. |
| CE-D12 | Perbarui ringkasan saat pertanyaan keluar, topik berubah, ada koreksi, muncul informasi pekerjaan penting atau anggaran hampir penuh. |
| CE-D13 | Catat topik, fakta, hal yang belum diketahui dan relasi pertanyaan beserta asal, waktu dan status konfirmasi. |
| CE-D14 | Batasi ringkasan internal pada 500 token sebagai parameter M0. Ambil bagian relevan untuk prompt. |
| CE-D15 | Gunakan ringkasan secara internal selama sesi. Tampilkan hasil analitik yang disetujui di Riwayat. |
| CE-D16 | Untuk M0 dan MVP awal gunakan kata kunci, kategori dan atribut terstruktur. Evaluasi pencarian semantik bila pengujian menunjukkan kebutuhan. |
| CE-D17 | Batas seleksi awal adalah dua pengalaman kerja, dua proyek, lima keahlian, dua sertifikasi dan satu pendidikan. Ambil sesuai kebutuhan. |
| CE-D18 | Saring izin dan status konfirmasi dahulu. Uji bobot pertanyaan 40%, kategori 20%, posisi 20%, topik 10%, kebaruan 10%. |
| CE-D19 | Jika fakta kurang, kirim status tersebut agar Answer Engine menampilkan panduan dan contoh bersyarat sesuai AAE-D07. |
| CE-D20 | Prioritaskan topik aktif. Simpan topik terdahulu yang relevan dalam ringkasan untuk rujukan berikutnya. |
| CE-D21 | Hubungkan rujukan seperti “proyek tadi” bila acuannya jelas. Tahan kesimpulan spesifik jika beberapa proyek cocok. |
| CE-D22 | Tandai konflik sumber. Gunakan bagian yang dapat dipastikan dan keluarkan angka yang disengketakan. |
| CE-D23 | Koreksi eksplisit kandidat dari sumber berizin memperbarui konteks sesi. Batalkan penggunaan ulang informasi lama. |
| CE-D24 | Perubahan profil permanen dilakukan pengguna melalui halaman profil. |
| CE-D25 | Target input 2.000 token mencakup instruksi 400, profil 400, pekerjaan 300, percakapan 500, pertanyaan 200 dan skema 200. Dalam percakapan, uji alokasi fleksibel 250 untuk informasi terbaru, 150 untuk topik lama dan 100 untuk tambahan atau koreksi. |
| CE-D26 | Kurangi percakapan lama yang tidak relevan, detail perusahaan tambahan, pengalaman bernilai rendah, detail topik lama dan duplikasi. Pertahankan aturan privasi, pertanyaan aktif, fakta penting, koreksi dan struktur wajib. |
| CE-D27 | Izinkan maksimal 3.000 token hanya untuk pertanyaan teknis kompleks, majemuk, behavioral yang perlu konteks, atau jika pemangkasan merusak makna. Periksa anggaran melalui AI Usage Manager sebelum pengecualian. |
| CE-D28 | Saat koneksi putus, pertahankan konteks sesi yang masih valid dan tandai jeda. Lanjutkan dari audio baru tanpa merekonstruksi bagian hilang. |
| CE-D29 | Pulihkan sesi yang masih tersedia setelah refresh. Menutup Dashboard atau Floating Mode mempertahankan sesi. Perpindahan perangkat memerlukan konfirmasi dan penghentian aliran lama. Jelaskan keterbatasan jika memori server hilang. Pulihkan tanpa kuota kedua. |
| CE-D30 | Saat sesi berakhir, termasuk jika analisis gagal, hapus transkrip, ringkasan, memori aktif, riwayat saran, cache, prompt dan data mikrofon sementara. Profil serta analitik mengikuti kebijakan masing-masing. |
| CE-D31 | Ikat konteks pada akun, sesi, mode, pekerjaan dan izin aktif. Isolasi latihan, wawancara dan pengguna. |
| CE-D32 | Uji pengambilan memori ≤20 ms, seleksi profil ≤50 ms, konteks siap ≤100 ms dan total penyusunan prompt ≤150 ms. Target uji nol kebocoran antar pengguna dan nol klaim personal tanpa dasar akibat konteks. |

## Skenario M0

Seluruh skenario menunggu pengujian menggunakan profil dan percakapan simulasi berizin.

| ID | Skenario dan hasil yang diperiksa |
|---|---|
| CE-T01 | Muat profil dan CV ditinjau. Periksa asal setiap fakta. |
| CE-T02 | Uji seleksi pengalaman dengan bobot dan batas per jenis menggunakan pertanyaan acuan. |
| CE-T03 | Bandingkan rujukan jelas dan ambigu. Hanya kaitan yang jelas boleh digunakan. |
| CE-T04 | Alihkan topik teknis ke gaji. Pastikan detail kompensasi hanya masuk ketika relevan. |
| CE-T05 | Kembali ke topik setelah 20 pertanyaan. Periksa fakta yang dapat dipulihkan dan rincian yang belum diketahui. |
| CE-T06 | Tambahkan pertanyaan keenam. Verifikasi isi jendela dan navigasi lima saran. |
| CE-T07 | Picu pembaruan ringkasan dan periksa batas 500 token. |
| CE-T08 | Bandingkan ringkasan dengan sumber, waktu dan izin asli, termasuk hasil peringkasan yang selesai terlambat. |
| CE-T09 | Berikan tiga durasi pengalaman yang bertentangan. Pastikan angka sengketa dikeluarkan. |
| CE-T10 | Koreksi versi Laravel dalam sesi berizin. Periksa prompt berikutnya dan profil permanen. |
| CE-T11 | Jalankan wawancara tanpa mikrofon. Saran memakai Meet dan profil. |
| CE-T12 | Aktifkan mikrofon hanya untuk analisis. Periksa prompt dan ringkasan saran bebas dari ucapan kandidat. |
| CE-T13 | Aktifkan izin konteks terpisah. Periksa penggunaan ucapan aktual sesuai waktu izin. |
| CE-T14 | Cabut izin saat generasi berjalan. Periksa ringkasan, cache, permintaan berikutnya dan hasil tertunda. Uji izin analisis secara independen. |
| CE-T15 | Bandingkan saran AI dan ucapan yang berbeda. Verifikasi fakta hanya dari sumber yang diizinkan. |
| CE-T16 | Uji input normal, pengecualian, batas maksimum dan penolakan anggaran. Periksa bahwa pemangkasan mempertahankan maksud pertanyaan. |
| CE-T17 | Putuskan jaringan, refresh, pindah perangkat dan simulasikan restart server. Periksa jeda, pesan keterbatasan dan kuota. |
| CE-T18 | Uji dua akun, dua pekerjaan, sesi baru, latihan dan wawancara. Periksa isolasi konteks. |
| CE-T19 | Akhiri sesi dengan analisis berhasil dan gagal. Periksa penghapusan seluruh data sementara. |
| CE-T20 | Ukur waktu per tahap, relevansi terhadap acuan, memori dan token. Laporkan jumlah sampel, median, P95 dan penyimpangan. |

## Paket revisi wireframe

Setelah seluruh PRD modul inti selesai, terapkan kontrol persetujuan di Interview Preparation, penjelasan izin di Audio Setup, indikator konteks terbatas di Floating Mode, status pemulihan di Standard Mode dan keterangan retensi di Settings → Privacy & Data.
