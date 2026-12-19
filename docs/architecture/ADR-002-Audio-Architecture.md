---
document_id: ADR-002
title: Arsitektur Audio GoTalk
version: 1.0.0
status: Disetujui
task_status: Selesai
phase: P02 — Architecture Decision Records
owner: Pemilik Produk
created_at: 2026-12-08
updated_at: 2026-12-14
language: id
approved_at: 2026-12-14
dependencies:
  - ADR-001-Technology-Stack.md
  - ../product/PRD-Master-GoTalk.md
  - ../product/Product-Roadmap.md
---

# ADR-002 — Arsitektur Audio GoTalk

## Persetujuan konteks sesi

Pengguna dapat mengaktifkan **Gunakan jawaban saya sebagai konteks saran AI** secara terpisah per sesi saat mikrofon analisis aktif. Pilihan ini awalnya nonaktif. Saat dicabut, keluarkan fakta yang hanya bersumber dari mikrofon beserta turunannya dari konteks saran. Pertanyaan wawancara berasal dari tab Meet. Lihat [PRD-M06](../modules/PRD-Context-Engine.md).

## Konteks

ADR ini dibuka melalui PV-R76 untuk merinci sumber audio, alur izin, dan penanganan audio browser. M0 menguji latihan di GoTalk dan wawancara berizin di Google Meet pada Chrome di Windows. Audio yang diperlukan dikirim melalui WebSocket ke server GoTalk sesuai [ADR-001](ADR-001-Technology-Stack.md).

## Sumber audio dan izin

| Skenario | Sumber | Dasar peninjauan |
|---|---|---|
| Wawancara langsung | Audio tab Google Meet yang dipilih pengguna | Konfirmasi bahwa asistensi AI diizinkan sebelum meminta berbagi audio tab. Pengguna memilih sumber melalui dialog browser. |
| Latihan bersuara | Mikrofon kandidat | Pengguna memberi izin akses mikrofon untuk sesi latihan di GoTalk. |
| Analisis jawaban wawancara langsung | Mikrofon kandidat, opsional | Pengguna memilih analisis jawaban dan mengizinkan mikrofon untuk sesi tersebut. Asistensi dapat berjalan dengan audio tab saja. PV-R77. |

Browser meminta tindakan pengguna untuk memulai berbagi tab dan meminta izin setiap kali penangkapan tab dimulai. Dialog berbagi dapat memberikan trek video bersama audio. Verifikasi pada M0 bahwa GoTalk memproses audio yang diperlukan dan trek video dikecualikan dari transmisi serta penyimpanan. Gunakan indikator pengambilan aktif dan hentikan pengambilan saat sesi berakhir atau pengguna menghentikan berbagi.

## Izin mikrofon dan hasil sesi (PV-R77)

- Setelah pengguna pertama kali berhasil login, tampilkan tujuan akses mikrofon serta pilihan **Izinkan mikrofon** dan **Lewati**. Minta izin browser saat pengguna memilih **Izinkan mikrofon**. Jika browser membuka trek mikrofon untuk memeriksa akses, hentikan trek setelah pemeriksaan. Pemrosesan audio dimulai saat sesi yang memerlukannya berjalan.
- Pengguna yang melewati atau menolak izin dapat melanjutkan ke GoTalk dan memberikan izin saat memilih fitur yang memakai mikrofon. Pada wawancara langsung, gunakan mikrofon GoTalk hanya bila pengguna memilih analisis jawaban dan mengizinkan aksesnya.
- Jika izin untuk sesi tersebut dilewati atau ditolak, saran tetap menggunakan audio tab yang diizinkan. Pada hasil sesi, tampilkan **“Analisis jawaban tidak tersedia karena akses mikrofon tidak diizinkan untuk sesi ini.”** ketika izin adalah penyebab analisis tidak tersedia. Gunakan penanganan PRD-07 untuk kegagalan analisis lainnya.

## Pemulihan audio tab (PV-R78)

Jika audio tab Meet tidak tersedia atau pengguna berhenti berbagi, GoTalk menahan saran dan menampilkan tombol **Pilih ulang tab Google Meet**. Saran dapat dilanjutkan setelah audio tab yang diizinkan tersedia.

## Pemisahan sumber audio M0 (PV-R79)

Untuk M0, audio tab Google Meet dan mikrofon kandidat dikirim sebagai dua aliran logis terpisah melalui koneksi WebSocket sesi yang sama. Audio tab menjadi sumber saran. Audio mikrofon kandidat yang diizinkan menjadi sumber suara kandidat untuk analisis jawaban.

## Urutan penetapan format audio M0 (PV-R80)

Penyedia transkripsi M0 dipilih di ADR-003 terlebih dahulu. Setelah itu, ADR-002 menetapkan format audio dan laju sampel M0 berdasarkan spesifikasi input yang didukung penyedia tersebut.

## Format audio M0 untuk penyedia transkripsi

Mengikuti keputusan Deepgram Nova-3 Multilingual di [ADR-003](ADR-003-AI-Architecture.md), gunakan PCM signed 16-bit little-endian (`linear16`), 16.000 Hz, mono per sumber audio. Koneksi server GoTalk ke Deepgram mengirim byte PCM mentah. Kontainer WAV digunakan untuk klip masukan benchmark. Parameter ini mengikuti konfigurasi yang berhasil digunakan di benchmark M0.

[Dokumentasi streaming Deepgram Nova-3](https://developers.deepgram.com/docs/nova-3-language-prompting)

## Pemrosesan audio M0

Browser melakukan resampling dan konversi per sumber. Potongan dikirim berurutan dengan identitas sumber. Batasi antrean per sumber. Saat audio tertinggal melewati batas, tahan saran, tampilkan gangguan dan lanjutkan dari audio baru. Ukuran potongan, batas antrean dan kebutuhan deteksi aktivitas suara diuji pada M0.

## Bukti yang dibutuhkan pada M0

- Uji penawaran izin pada alur login pertama, pilihan **Izinkan mikrofon** dan **Lewati**, serta penghentian trek pemeriksaan izin. Skenario persiapan izin dapat disimulasikan pada halaman uji M0.
- Uji sesi langsung ketika pengguna menolak atau melewati izin mikrofon. Saran tetap berjalan dari audio tab yang diizinkan dan hasil sesi menampilkan alasan terkait izin.
- Uji persetujuan sesi, berbagi tab dengan audio, izin mikrofon terpisah, dan penghentian berbagi.
- Gunakan suara uji yang berbeda pada tab Meet, tab lain, dan mikrofon. Verifikasi sumber yang diterima dan pastikan peserta tetap mendengar panggilan.
- Verifikasi mikrofon dan audio tab ketika keduanya dipakai sesuai izin. Catat potensi pengulangan suara dan dampaknya pada transkripsi.
- Uji bahwa akhir sesi menghentikan pengambilan audio dan penerusan di server. Ikuti penghapusan audio mentah dan transkrip lengkap yang ditetapkan di PRD Master.

## Referensi

- [ADR-001 — Stack Teknologi GoTalk](ADR-001-Technology-Stack.md)
- [PRD Master GoTalk](../product/PRD-Master-GoTalk.md#sumber-audio-di-browser)
- [Chrome Screen sharing controls](https://developer.chrome.com/docs/web-platform/screen-sharing-controls)
- [MDN getDisplayMedia](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getDisplayMedia)
- [MDN getUserMedia](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia)

## Riwayat perubahan

| Versi | Tanggal | Perubahan |
|---|---|---|
| 0.1.0 | 2026-12-08 | Buka peninjauan sumber audio, izin, dan pengujian browser melalui PV-R76. |
| 0.2.0 | 2026-12-09 | Catat izin mikrofon pada login pertama, akses opsional ketika wawancara langsung, dan penjelasan pada hasil sesi melalui PV-R77. |
| 0.3.0 | 2026-12-09 | Catat pemulihan audio tab Google Meet melalui PV-R78. |
| 0.4.0 | 2026-12-09 | Catat pemisahan audio tab Meet dan mikrofon kandidat melalui PV-R79. |
| 0.5.0 | 2026-12-09 | Catat urutan pemilihan penyedia dan penetapan format audio melalui PV-R80. |
| 0.6.0 | 2026-12-14 | Catat Deepgram sebagai penyedia M0 dan baseline audio yang berhasil digunakan di benchmark. |
| 1.0.0 | 2026-12-14 | Sahkan baseline M0 dan penanganan antrean audio. |
