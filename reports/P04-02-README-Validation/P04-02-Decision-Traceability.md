# Pelacakan keputusan

| ID | Kebutuhan | Bagian | Implementasi | Bukti | Uji |
| --- | --- | --- | --- | --- | --- |
| RD-D01 | Gunakan bahasa Indonesia sebagai bahasa utama. | GoTalk | IMPLEMENTED | README.md L1 dan logs/sources.json | RD-T16 |
| RD-D02 | Pertahankan istilah teknis bahasa Inggris yang lazim. | GoTalk | IMPLEMENTED | README.md L7 dan logs/sources.json | RD-T16 |
| RD-D03 | Gunakan GitHub Flavored Markdown. | GoTalk | IMPLEMENTED | README.md L11 dan screenshots/README.png | RD-T14 |
| RD-D04 | Tampilkan nama GoTalk dan deskripsi produk singkat. | GoTalk | IMPLEMENTED | README.md L1 dan README.md L9, L219 | RD-T01 |
| RD-D05 | Gunakan badge runtime, package manager, dan status pengembangan yang akurat. Jangan menampilkan badge CI, coverage, deployment, atau production readiness yang belum terbukti. | GoTalk | IMPLEMENTED | README.md L3 dan logs/test2.txt | RD-T02 |
| RD-D06 | Sediakan daftar isi dengan navigasi internal. | GoTalk | IMPLEMENTED | README.md L11 dan logs/links.json | RD-T09 |
| RD-D07 | Gunakan tampilan profesional, minimalis, konsisten, dan mudah dipindai. | GoTalk | IMPLEMENTED | README.md L11 dan screenshots/README.png | RD-T14 |
| RD-D08 | Jangan membuat atau menambahkan logo baru sebelum identitas visual disetujui. | GoTalk | IMPLEMENTED | README.md L3 dan screenshots/README.png | RD-T14 |
| RD-D09 | Jelaskan permasalahan yang ingin diselesaikan GoTalk. | GoTalk | IMPLEMENTED | README.md L7 dan logs/sources.json | RD-T16 |
| RD-D10 | Jelaskan target pengguna secara ringkas. | GoTalk | IMPLEMENTED | README.md L7 dan logs/sources.json | RD-T16 |
| RD-D11 | Jelaskan mode latihan dan mode wawancara sesuai keputusan produk. | Cakupan produk | IMPLEMENTED | README.md L70 dan README.md L65–118 | RD-T12 |
| RD-D12 | Pisahkan fitur yang tersedia, direncanakan, dan di luar cakupan awal. | Cakupan produk | IMPLEMENTED | README.md L65 dan README.md L65–118 | RD-T12 |
| RD-D13 | Tampilkan fase pengembangan P04. | GoTalk | IMPLEMENTED | README.md L9 dan README.md L9, L219 | RD-T01 |
| RD-D14 | Jelaskan bahwa aplikasi saat ini masih berupa engineering foundation dengan simulasi lokal. | GoTalk | IMPLEMENTED | README.md L9 dan README.md L65–118 | RD-T12 |
| RD-D15 | Jelaskan penggunaan AI untuk asistensi wawancara ketika diizinkan oleh pihak terkait. | GoTalk | IMPLEMENTED | README.md L7 dan logs/sources.json | RD-T16 |
| RD-D16 | Jangan memasukkan harga, biaya operasional, strategi monetisasi, anggaran internal atau informasi bisnis sensitif. | Cakupan produk | IMPLEMENTED | README.md L65 dan logs/final.txt | RD-T11 |
| RD-D17 | Tampilkan diagram arsitektur menggunakan Mermaid yang kompatibel dengan GitHub. | Implementasi lokal | IMPLEMENTED | README.md L81 dan screenshots/diagram0.png | RD-T10 |
| RD-D18 | Pisahkan diagram arsitektur yang telah diimplementasikan dengan arsitektur yang direncanakan. | Rencana M0 | IMPLEMENTED | README.md L91 dan screenshots/diagram0.png | RD-T10 |
| RD-D19 | Tampilkan tabel technology stack dengan fungsi dan status implementasi yang jelas. | Teknologi | IMPLEMENTED | README.md L106 dan README.md L65–118 | RD-T12 |
| RD-D20 | Tampilkan struktur direktori repository yang aktual. Batasi hingga direktori dan berkas yang penting. | Struktur repository | IMPLEMENTED | README.md L120 dan logs/final.txt | RD-T15 |
| RD-D21 | Jelaskan tanggung jawab: | Struktur repository | IMPLEMENTED | README.md L120 dan logs/links.json | RD-T04 |
| RD-D22 | Dokumentasikan Node.js 26.15.1 dan pnpm 11.25.0. | Persyaratan | IMPLEMENTED | README.md L17 dan logs/test2.txt | RD-T02 |
| RD-D23 | Jelaskan kebijakan Latest Validated LTS secara ringkas. | Teknologi | IMPLEMENTED | README.md L116 dan logs/sources.json | RD-T16 |
| RD-D24 | Tautkan Technology Lifecycle Policy, dokumentasi runtime, dan ADR yang relevan. | Dokumentasi dan roadmap | IMPLEMENTED | README.md L226 dan logs/links.json | RD-T09 |
| RD-D25 | Jadikan Windows 11, PowerShell, dan Chrome sebagai lingkungan panduan utama. | Persyaratan | IMPLEMENTED | README.md L17 dan screenshots/awal.png | RD-T06 |
| RD-D26 | Sediakan panduan clone repository menggunakan URL resmi. | Instalasi | IMPLEMENTED | README.md L35 dan logs/test8.txt | RD-T05 |
| RD-D27 | Sediakan pemeriksaan: | Persyaratan | IMPLEMENTED | README.md L19 dan logs/test2.txt | RD-T02 |
| RD-D28 | Gunakan pnpm install --frozen-lockfile sebagai perintah instalasi dependency standar. | Instalasi | IMPLEMENTED | README.md L37 dan logs/test8.txt | RD-T05 |
| RD-D29 | Dokumentasikan instalasi Chromium sesuai konfigurasi Playwright repository. | Instalasi | IMPLEMENTED | README.md L43 dan logs/commands.json | RD-T08 |
| RD-D30 | Dokumentasikan pnpm dev untuk menjalankan frontend dan backend bersamaan. | Menjalankan simulasi | IMPLEMENTED | README.md L51 dan screenshots/awal.png | RD-T06 |
| RD-D31 | Dokumentasikan pnpm dev:web dan pnpm dev:server secara terpisah. | Menjalankan simulasi | IMPLEMENTED | README.md L54 dan screenshots/awal.png | RD-T06 |
| RD-D32 | Tampilkan alamat frontend, backend dan health endpoint berdasarkan konfigurasi aktual. | Menjalankan simulasi | IMPLEMENTED | README.md L56 dan logs/browser.json | RD-T07 |
| RD-D33 | Jelaskan hasil simulasi yang diharapkan: | Menjalankan simulasi | IMPLEMENTED | README.md L58 dan logs/browser.json | RD-T07 |
| RD-D34 | Jelaskan cara menghentikan development server menggunakan Ctrl+C. | Menjalankan simulasi | IMPLEMENTED | README.md L59 dan screenshots/awal.png | RD-T06 |
| RD-D35 | Dokumentasikan seluruh script aktual dari package.json. | Perintah pengembangan | IMPLEMENTED | README.md L134 dan logs/links.json | RD-T04 |
| RD-D36 | Jelaskan perbedaan lint, formatting, type checking, build, unit test, integration test, dan E2E test. | Perintah pengembangan | IMPLEMENTED | README.md L134 dan logs/commands.json | RD-T08 |
| RD-D37 | Jelaskan secara eksplisit bahwa pnpm check belum mencakup pnpm test:e2e berdasarkan script saat ini. | Pengujian | IMPLEMENTED | README.md L154 dan logs/commands.json | RD-T08 |
| RD-D38 | Sediakan urutan pemeriksaan sebelum commit. | Pengujian | IMPLEMENTED | README.md L156 dan logs/commands.json | RD-T08 |
| RD-D39 | Tambahkan troubleshooting apabila Node.js dan pnpm tidak sesuai. | Mengatasi kendala | IMPLEMENTED | README.md L169 dan README.md L164–211 | RD-T13 |
| RD-D40 | Tambahkan troubleshooting ERR_UNKNOWN_BUILTIN_MODULE dan node:sqlite akibat runtime yang tidak kompatibel. | Mengatasi kendala | IMPLEMENTED | README.md L169 dan README.md L164–211 | RD-T13 |
| RD-D41 | Tambahkan troubleshooting LF/CRLF, .gitattributes dan Biome. | Mengatasi kendala | IMPLEMENTED | README.md L176 dan README.md L164–211 | RD-T13 |
| RD-D42 | Tambahkan troubleshooting Playwright browser executable yang belum tersedia atau tidak sesuai. | Mengatasi kendala | IMPLEMENTED | README.md L183 dan README.md L164–211 | RD-T13 |
| RD-D43 | Tambahkan troubleshooting port 3000 dan 5173. | Mengatasi kendala | IMPLEMENTED | README.md L189 dan README.md L164–211 | RD-T13 |
| RD-D44 | Tambahkan troubleshooting PATH serta penjelasan bahwa .venv digunakan untuk kebutuhan Python terpisah dan tidak diperlukan untuk menjalankan aplikasi web GoTalk. | Mengatasi kendala | IMPLEMENTED | README.md L169 dan README.md L164–211 | RD-T13 |
| RD-D45 | Tambahkan troubleshooting sertifikat TLS dan UNABLE_TO_VERIFY_LEAF_SIGNATURE. | Mengatasi kendala | IMPLEMENTED | README.md L202 dan README.md L164–211 | RD-T13 |
| RD-D46 | Sediakan navigasi dokumentasi P01 sampai P04. | Dokumentasi dan roadmap | IMPLEMENTED | README.md L217 dan logs/links.json | RD-T09 |
| RD-D47 | Tautkan ADR, PRD, system architecture, data model, dan dokumentasi engineering yang relevan. | Dokumentasi dan roadmap | IMPLEMENTED | README.md L222 dan logs/links.json | RD-T09 |
| RD-D48 | Tautkan roadmap resmi: | Dokumentasi dan roadmap | IMPLEMENTED | README.md L219 dan README.md L9, L219 | RD-T01 |
| RD-D49 | Gunakan tautan relatif untuk dokumen repository. | Dokumentasi dan roadmap | IMPLEMENTED | README.md L222 dan logs/links.json | RD-T09 |
| RD-D50 | Jangan menautkan laporan privat, log lokal, screenshot internal, direktori sementara atau file yang tidak tersedia di GitHub. | Dokumentasi dan roadmap | IMPLEMENTED | README.md L219 dan logs/final.txt | RD-T11 |
| RD-D51 | Jelaskan larangan menyimpan API key dan credential di source control. | Keamanan dan privasi | IMPLEMENTED | README.md L215 dan logs/final.txt | RD-T11 |
| RD-D52 | Jelaskan bahwa simulasi lokal saat ini tidak membutuhkan API key. | Keamanan dan privasi | IMPLEMENTED | README.md L215 dan logs/final.txt | RD-T11 |
| RD-D53 | Tunda panduan kontribusi lengkap hingga P04-05. | Kontribusi dan lisensi | IMPLEMENTED | README.md L230 dan logs/sources.json | RD-T16 |
| RD-D54 | Jangan menetapkan lisensi baru atau menyatakan repository open source tanpa dasar yang valid. | Kontribusi dan lisensi | IMPLEMENTED | README.md L230 dan logs/sources.json | RD-T16 |
| RD-D55 | Pertahankan README sebagai ringkasan dan pintu masuk dokumentasi, tanpa menyalin seluruh PRD atau ADR. | Dokumentasi dan roadmap | IMPLEMENTED | README.md L217 dan logs/sources.json | RD-T16 |
| RD-D56 | Jelaskan bahwa README perlu ditinjau ketika terdapat perubahan milestone yang memengaruhi instalasi, runtime, konfigurasi atau penggunaan aplikasi. | Kontribusi dan lisensi | IMPLEMENTED | README.md L230 dan logs/sources.json | RD-T16 |

## Tindak lanjut

Lampiran menyebut FU-01–05 tanpa definisi individual. Pemetaan kerja berikut mengikuti lima kelompok pemecahan masalah, seluruhnya tercakup dalam RD-T13. Konfirmasikan urutan ID saat tinjauan.

- FU-01 · Runtime, PATH, .venv dan node:sqlite · RD-D39, D40, D44 · Mengatasi kendala L166
- FU-02 · LF/CRLF dan Biome · RD-D41 · Mengatasi kendala L173
- FU-03 · Chromium Playwright · RD-D42 · Mengatasi kendala L180
- FU-04 · Port dan kepemilikan proses · RD-D43 · Mengatasi kendala L187
- FU-05 · Sertifikat TLS · RD-D45 · Mengatasi kendala L198
