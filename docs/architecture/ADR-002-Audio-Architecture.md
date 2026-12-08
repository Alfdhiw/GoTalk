---
document_id: ADR-002
title: Arsitektur Audio GoTalk
version: 0.1.0
status: Draf
task_status: Dalam Proses
phase: P02 — Architecture Decision Records
owner: Pemilik Produk
created_at: 2026-12-08
updated_at: 2026-12-08
language: id
approved_at: null
dependencies:
  - ADR-001-Technology-Stack.md
  - ../product/PRD-Master-GoTalk.md
  - ../product/Product-Roadmap.md
---

# ADR-002 — Arsitektur Audio GoTalk

## Konteks

ADR ini dibuka melalui PV-R76 untuk merinci sumber audio, alur izin, dan penanganan audio browser. M0 menguji latihan di GoTalk dan wawancara berizin di Google Meet pada Chrome di Windows. Audio yang diperlukan dikirim melalui WebSocket ke server GoTalk sesuai [ADR-001](ADR-001-Technology-Stack.md).

## Sumber audio dan izin

| Skenario | Sumber | Dasar peninjauan |
|---|---|---|
| Wawancara langsung | Audio tab Google Meet yang dipilih pengguna | Konfirmasi bahwa asistensi AI diizinkan sebelum meminta berbagi audio tab. Pengguna memilih sumber melalui dialog browser. |
| Latihan bersuara | Mikrofon kandidat | Pengguna memberi izin akses mikrofon untuk sesi latihan di GoTalk. |
| Analisis jawaban wawancara langsung | Mikrofon kandidat saat diperlukan | PRD Master menetapkan izin terpisah. Peninjauan ADR ini menetapkan kapan izin diminta dan bagaimana sesi berjalan bila pengguna memilih melewatinya. |

Browser meminta tindakan pengguna untuk memulai berbagi tab dan meminta izin setiap kali penangkapan tab dimulai. Dialog berbagi dapat memberikan trek video bersama audio. Verifikasi pada M0 bahwa GoTalk memproses audio yang diperlukan dan trek video dikecualikan dari transmisi serta penyimpanan. Gunakan indikator pengambilan aktif dan hentikan pengambilan saat sesi berakhir atau pengguna menghentikan berbagi.

## Keputusan yang perlu ditinjau

1. Kapan mikrofon kandidat diminta saat wawancara langsung dan hasil apa yang ditampilkan ketika izin mikrofon ditolak atau dilewati.
2. Bagaimana alur pemilihan sumber menangani pemilihan yang keliru, tab tanpa trek audio, dan pengguna yang menghentikan berbagi.
3. Bagaimana trek tab dan mikrofon dibedakan di jalur WebSocket. Rinci format audio, resampling, buffering, dan deteksi aktivitas suara berdasarkan kebutuhan M0 serta antarmuka penyedia transkripsi.

## Bukti yang dibutuhkan pada M0

- Uji persetujuan sesi, berbagi tab dengan audio, izin mikrofon terpisah, penolakan izin, dan penghentian berbagi.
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
