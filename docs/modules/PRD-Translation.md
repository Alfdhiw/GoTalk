---
document_id: PRD-M09
title: PRD Translation GoTalk
version: 1.0.0
status: Disetujui
approved_at: 2026-12-20
owner: Pemilik Produk
phase: P03
---

# PRD-M09 — Translation

Pengguna dapat membaca ringkasan pertanyaan dalam satu bahasa dan menyiapkan jawaban dalam bahasa lain. Contohnya, untuk pertanyaan “Tell me about a deployment that didn’t go as planned. What did you change afterward?”, pilihan bantuan Indonesia dan saran **Ikuti pertanyaan** menghasilkan ringkasan “Ceritakan deployment yang tidak sesuai rencana. Apa yang Anda ubah setelahnya?” serta saran dalam bahasa Inggris.

## Keputusan produk

| ID | Perilaku yang disetujui |
|---|---|
| TR-D01 | Terjemahkan ringkasan pertanyaan wawancara terkonfirmasi antara bahasa Indonesia dan Inggris. Pertahankan akses ke teks asli selama sesi. Tunda penerjemahan seluruh percakapan langsung. |
| TR-D02 | Di Interview Preparation, tawarkan **Bantuan memahami pertanyaan** dengan pilihan **Bahasa asli** sebagai bawaan, **Indonesia** dan **English**. Tampilkan satu ringkasan ketika bahasa sumber sudah sesuai pilihan. |
| TR-D03 | Sediakan **Bahasa saran** dengan pilihan **Ikuti pertanyaan** sebagai bawaan, **Indonesia** dan **English**. Preferensi bantuan hanya mengatur ringkasan. |
| TR-D04 | Untuk pertanyaan campuran, ikuti bahasa pembawa maksud utama. Jika seimbang, gunakan bahasa pertanyaan terkonfirmasi sebelumnya. Jika pertanyaan pertama ambigu, gunakan preferensi bahasa wawancara eksplisit, lalu bahasa antarmuka bila diperlukan. |
| TR-D05 | Buat pertanyaan latihan dalam bahasa latihan pilihan pengguna. Tawarkan bantuan setelah teks tersedia. Catat bahasa latihan aktual untuk perbandingan perkembangan. |
| TR-D06 | Gunakan pertanyaan asli yang dikonfirmasi Question Detection sebagai dasar saran. Sertakan bahasa tujuan dan kaitkan ringkasan dengan ID pertanyaan asli. |
| TR-D07 | Pertahankan nama, perusahaan, produk, singkatan, versi, angka, satuan, mata uang, periode, batas dan penyangkalan. Sesuaikan format lokal hanya jika nilainya identik. Terjemahkan “up to 15%” menjadi “hingga 15%”. |
| TR-D08 | Pertahankan istilah lazim seperti deployment, rollback, Laravel dan GitHub Actions. Gunakan padanan Indonesia bila jelas dan lebih mudah dipahami. |
| TR-D09 | Pertahankan semua subpertanyaan, pelaku tindakan, waktu dan tingkat kepastian. Pertanyaan hipotetis harus tetap hipotetis agar pengguna tidak diarahkan mengklaim pengalaman. |
| TR-D10 | Pertahankan teks asli yang tersedia. Untuk bahasa di luar cakupan, beri peringatan sesuai M03. Jika angka, negasi atau maksud penting meragukan, tampilkan **Bagian pertanyaan belum jelas** dan tahan saran yang bergantung padanya. Jika hanya terjemahan gagal dan sumber jelas, lanjutkan saran dari sumber. |
| TR-D11 | Pada Floating Mode dan Standard Mode, tampilkan satu ringkasan, maksimal tiga poin saran dan **Lihat pertanyaan asli** ketika terjemahan digunakan. Beri label bahasa singkat ketika bahasa ringkasan dan saran berbeda. Sediakan **Lihat detail** untuk uraian lebih panjang. |
| TR-D12 | Saat pembuatan jawaban diperlukan, minta ringkasan dan saran sesuai kedua preferensi dalam satu permintaan M05. M09 menentukan aturan bahasa dan memeriksa hasil. Tampilkan poin yang sudah valid meski ringkasan masih diproses. Ukur dampak token dan waktu. |
| TR-D13 | Terapkan perubahan bahasa di panel mulai pertanyaan berikutnya. Tampilkan **Berlaku mulai pertanyaan berikutnya**. Pertahankan tampilan yang sedang dibaca. Gunakan kembali cache hanya jika isi, konteks serta kedua pilihan bahasa sesuai. |
| TR-D14 | Ikat hasil dengan sesi, ID pertanyaan, versi teks dan bahasa tujuan. Abaikan hasil versi lama setelah koreksi. Hapus terjemahan dan cache sementara saat sesi berakhir. |
| TR-D15 | Untuk terjemahan gunakan teks pertanyaan dan konteks istilah minimum. Dalam permintaan gabungan, batasi fakta kandidat sesuai kebutuhan saran dan izin aktif. Buka kembali teks asli dan terjemahan dari memori sesi. |
| TR-D16 | Bandingkan klip yang sama dengan bantuan aktif dan nonaktif. Ukur perubahan makna kritis, cakupan subpertanyaan, ketepatan istilah, latensi dan biaya per pertanyaan. Laporkan median, P95 dan jumlah sampel untuk latensi. Sasaran awal M05 adalah maksimal tiga detik dari akhir pertanyaan hingga poin pertama terlihat. |

## Skenario pengujian M0

Seluruh 15 skenario menunggu pengujian. Gunakan klip simulasi berizin dengan teks acuan dan daftar unsur makna yang wajib dipertahankan.

| ID | Keputusan | Skenario dan hasil yang diperiksa |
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

## Paket revisi wireframe

Setelah 12 PRD modul inti selesai, sertakan perubahan berikut dalam revisi Figma.

- **Interview Preparation** — dua pilihan bahasa dengan contoh ringkasan dan saran.
- **Panel wawancara** — label bahasa, akses ke pertanyaan asli dan pemberitahuan saat preferensi berubah.
- **Layar latihan** — bantuan memahami pertanyaan setelah teks latihan tersedia.

## Acuan

[PRD Master](../product/PRD-Master-GoTalk.md) · [Speech-to-Text](PRD-Speech-to-Text.md) · [Question Detection](PRD-Question-Detection.md) · [AI Answer Engine](PRD-AI-Answer-Engine.md) · [Context Engine](PRD-Context-Engine.md)
