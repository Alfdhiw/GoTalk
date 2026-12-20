---
document_id: PRD-M10
title: PRD AI Provider Manager GoTalk
version: 1.0.0
status: Disetujui
approved_at: 2026-12-20
owner: Pemilik Produk
phase: P03
---

# PRD-M10 — AI Provider Manager

Modul server ini menghubungkan layanan GoTalk dengan penyedia transkripsi dan model bahasa. Untuk setiap operasi, periksa versi konfigurasi sesi, izin pemrosesan, relevansi permintaan, kemampuan penyedia, kesehatan layanan dan otorisasi anggaran sebelum mengirim data. Teruskan hasil yang masih relevan ke modul pemanggil dan laporkan penggunaan setiap percobaan ke AI Usage Manager.

## Keputusan produk

| ID | Persyaratan yang disetujui |
|---|---|
| APM-D01 | Pusatkan integrasi penyedia AI dan transkripsi pada AI Provider Manager di server GoTalk. |
| APM-D02 | Dukung beberapa penyedia melalui kontrak bersama. Implementasi awal mencakup adapter Deepgram dan OpenAI. |
| APM-D03 | Atur model per fungsi sesuai tabel layanan. Pilih model pilot berdasarkan bukti pengujian M0. |
| APM-D04 | Pisahkan adapter, kontrak transkripsi, generasi teks dan penggunaan, registri penyedia, konfigurasi, kredensial, kesehatan, percobaan ulang dan penanganan galat. Tetapkan struktur direktori final pada P04. |
| APM-D05 | Standarkan respons per jenis operasi. Sertakan ID permintaan, penyedia, model, status, latensi, penggunaan dan hasil. Untuk saran, sediakan poin utama dan detail. Simpan metadata operasional di server. |
| APM-D06 | Validasi kemampuan wajib per fungsi sebelum digunakan. Periksa streaming, keluaran terstruktur, bahasa, pengukuran token, streaming audio, pembatalan dan pelaporan penggunaan sesuai kebutuhan operasi. |
| APM-D07 | Simpan kunci API dalam variabel lingkungan server atau pengelola rahasia. Keluarkan rahasia lokal dari Git dan batasi akses ke layanan server yang berwenang. |
| APM-D08 | Pisahkan kredensial pengembangan, pengujian dan produksi jika didukung penyedia. |
| APM-D09 | Batasi tampilan administratif pada status dan identitas kredensial tersamarkan bila diperlukan. |
| APM-D10 | Jika kredensial bocor, cabut kunci, hentikan akses terkait, rotasi, periksa penggunaan dan verifikasi pemulihan sebelum mengaktifkan layanan. |
| APM-D11 | Tunda dukungan kunci API pribadi pengguna hingga setelah MVP. |
| APM-D12 | Saring kredensial dari log, laporan galat dan keluaran klien. |
| APM-D13 | Kelola pemilihan penyedia dan model melalui konfigurasi server berversi yang dapat diperbarui tanpa perubahan logika bisnis. |
| APM-D14 | Ikat sesi pada versi konfigurasi saat mulai. Saat terjadi pencabutan kredensial, penghentian model atau penonaktifan keamanan, hentikan operasi terdampak dan terapkan kebijakan pemulihan yang diizinkan. |
| APM-D15 | Sebelum pilot atau produksi, periksa akses model, format, streaming, kualitas Indonesia dan Inggris, struktur M05, retensi, biaya dan latensi. Siapkan versi konfigurasi sebelumnya yang masih layak untuk pemulihan. |
| APM-D16 | Tunda perpindahan otomatis STT. Pulihkan Deepgram sesuai M03, tawarkan **Coba lagi** setelah batas otomatis, lalu tampilkan status gangguan bila berlanjut. |
| APM-D17 | Siapkan GPT-5 mini sebagai kandidat cadangan untuk GPT-5.4 mini. Biarkan cadangan nonaktif sampai lolos benchmark dan diaktifkan melalui konfigurasi. Evaluasi penyedia alternatif secara terpisah. Gangguan menyeluruh OpenAI dapat memengaruhi kedua model. |
| APM-D18 | Jika kelak aktif, batasi fallback pada gangguan teknis, model tidak tersedia atau timeout berulang sesuai kebijakan. Blokir jika kredensial dicabut, anggaran habis, izin dicabut, penyedia belum disetujui, atau untuk melewati penolakan keamanan. Batalkan permintaan usang. |
| APM-D19 | Uji batas waktu per operasi sesuai tabel M0. Ukur sasaran tampilan pengguna secara terpisah. |
| APM-D20 | Pusatkan batas percobaan ulang lintas modul, adapter dan SDK. Hitung seluruh percobaan otomatis dalam satu batas per operasi. Periksa ulang izin, relevansi, waktu dan anggaran sebelum mencoba lagi. |
| APM-D21 | Saat terkena rate limit, hormati waktu tunggu penyedia bila tersedia. Batasi antrean, buang permintaan kedaluwarsa dan tampilkan gangguan bila waktu pemulihan melampaui kebutuhan operasi. |
| APM-D22 | Terapkan circuit breaker per layanan dan model pada MVP. Uji lima kegagalan berturut-turut dalam 60 detik, penghentian 30 detik dan satu permintaan uji pemulihan. Buka kembali layanan jika berhasil atau hentikan sementara kembali jika gagal. |
| APM-D23 | Gunakan status Healthy, Degraded, Unavailable, Disabled dan Budget Blocked. Utamakan hasil trafik aktual untuk pemantauan. Batasi dan catat biaya pengujian sintetis. |
| APM-D24 | Tampilkan fungsi yang terganggu dan tindakan pemulihan kepada pengguna. Jelaskan identitas penyedia pemroses data melalui informasi privasi. |
| APM-D25 | Catat metadata operasional dan biaya sesuai bagian pengukuran. Saring audio, transkrip, CV, prompt personal, jawaban, saran dan kredensial dari log. |
| APM-D26 | M10 memilih model, menjalankan permintaan dan melaporkan penggunaan. M12 memeriksa anggaran, menghitung biaya kumulatif serta menyediakan laporan dan peringatan. Setiap percobaan berbayar termasuk retry dan fallback memerlukan otorisasi anggaran. Pertahankan estimasi hingga rekonsiliasi. |
| APM-D27 | Catat penyedia, model dan versinya bila tersedia, versi konfigurasi, tanggal aktivasi, status benchmark, referensi harga, kemampuan wajib dan versi sebelumnya. Uji ulang model baru pada kumpulan pengujian yang sama sebelum pilot atau produksi. |
| APM-D28 | Gunakan konfigurasi server pada M0. Sediakan pemantauan internal sederhana pada MVP untuk status layanan, model aktif, kegagalan, token, pengeluaran harian dan bulanan, rata-rata serta P95 latensi. Tunda GUI penggantian model dan pengelolaan kunci. |

## Konfigurasi awal dan pemulihan

| Operasi | Penyedia atau mekanisme | Timeout awal per percobaan | Maksimal percobaan ulang otomatis |
|---|---|---|---|
| Transkripsi | Deepgram Nova-3 Multilingual | 5 detik untuk membuka koneksi | 3 dengan jeda 1, 2 dan 4 detik |
| Saran | GPT-5.4 mini sebagai kandidat M0 | 4 detik menunggu respons pertama, 3 detik tanpa kemajuan streaming, 10 detik total | 1 dengan jeda awal 500 ms untuk gangguan jaringan sementara jika pertanyaan masih aktif |
| Terjemahan bersama saran | Satu permintaan M05 | Mengikuti saran | Berbagi batas dengan saran |
| Klasifikasi ambigu | Aturan internal, GPT-5.4 mini bila perlu | 1 detik untuk AI | 0 |
| Ringkasan tambahan | Aturan internal, GPT-5.4 mini secara selektif | 5 detik untuk AI | 1 |
| Analisis setelah sesi | GPT-5.4 mini sebagai kandidat uji | 30 detik | 1 |
| Ekstraksi CV | Ekstraksi teks PDF internal terlebih dahulu | Di luar operasi penyedia awal | Tidak berlaku |

Batas di atas merupakan parameter pengujian M0. Untuk saran, hentikan percobaan ketika batas pertama yang berlaku tercapai. Pertahankan sasaran M05 dari akhir pertanyaan hingga poin pertama terlihat dalam tiga detik dan jawaban lengkap tersedia dalam lima detik. Abaikan hasil terlambat setelah pembatalan dan catat penggunaan yang mungkin sudah ditagih.

## Pengukuran

Untuk setiap percobaan, catat ID permintaan, ID korelasi, ID sesi tersamarkan, penyedia, model, versi konfigurasi, operasi, token input, output dan cache, durasi audio, latensi, jumlah retry, estimasi biaya, biaya aktual bila tersedia dan kategori galat. Gunakan data yang sesuai jenis operasi. Tandai biaya yang belum terukur agar dapat direkonsiliasi.

## Skenario pengujian M0

Seluruh 18 skenario menunggu pengujian. Gunakan simulasi untuk gangguan, fallback dan kredensial. Batasi integrasi aktual pada pengujian berizin sesuai anggaran M0.

| ID | Keputusan | Skenario dan hasil yang diperiksa |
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

## Paket revisi wireframe

Setelah 12 PRD selesai, sertakan pemberitahuan gangguan utama di Dashboard, kesiapan layanan di Interview Preparation, indikator gangguan dan pemulihan di Floating Mode, pesan per fungsi di Standard Mode, informasi penyedia di Settings → Privacy & Data, serta alasan kegagalan analisis di hasil sesi. Catat kebutuhan pemantauan administrator secara terpisah dari wireframe pengguna.

## Acuan

[ADR-003](../architecture/ADR-003-AI-Architecture.md) · [ADR-005](../architecture/ADR-005-Security-Privacy.md) · [ADR-009](../architecture/ADR-009-Testing-and-Observability.md) · [Speech-to-Text](PRD-Speech-to-Text.md) · [AI Answer Engine](PRD-AI-Answer-Engine.md) · [Translation](PRD-Translation.md)
