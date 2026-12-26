# Ketertelusuran final

Pemetaan resmi menggantikan pemetaan sementara. RD-D40, RD-D43 dan RD-D45 tetap terpisah dari lima FU. Bukti log berada di logs/.

| ID | Kebutuhan | Bagian | Bukti | Uji | Status | Catatan |
| --- | --- | --- | --- | --- | --- | --- |
| RD-D01 | Gunakan bahasa Indonesia sebagai bahasa utama. | GoTalk | README L1 dan Product-Vision, System-Architecture, P04-01-Repository | RD-T16 | IMPLEMENTED | Dokumentasi |
| RD-D02 | Pertahankan istilah teknis bahasa Inggris yang lazim. | GoTalk | README L7 dan Product-Vision, System-Architecture, P04-01-Repository | RD-T16 | IMPLEMENTED | Dokumentasi |
| RD-D03 | Gunakan GitHub Flavored Markdown. | GoTalk | README L11 dan screenshots/README.png hanya lokal | RD-T14 | IMPLEMENTED | Dokumentasi |
| RD-D04 | Tampilkan nama GoTalk dan deskripsi produk singkat. | GoTalk | README L1 dan README L9 | RD-T01 | IMPLEMENTED | Dokumentasi |
| RD-D05 | Gunakan badge runtime, package manager, dan status pengembangan yang akurat. Jangan menampilkan badge CI, coverage, deployment, atau production readiness yang belum terbukti. | GoTalk | README L3 dan inspection.txt, node.txt | RD-T02 | IMPLEMENTED | Dokumentasi |
| RD-D06 | Sediakan daftar isi dengan navigasi internal. | GoTalk | README L11 dan links.json | RD-T09 | IMPLEMENTED | Dokumentasi |
| RD-D07 | Gunakan tampilan profesional, minimalis, konsisten, dan mudah dipindai. | GoTalk | README L11 dan screenshots/README.png hanya lokal | RD-T14 | IMPLEMENTED | Dokumentasi |
| RD-D08 | Jangan membuat atau menambahkan logo baru sebelum identitas visual disetujui. | GoTalk | README L3 dan screenshots/README.png hanya lokal | RD-T14 | IMPLEMENTED | Dokumentasi |
| RD-D09 | Jelaskan permasalahan yang ingin diselesaikan GoTalk. | GoTalk | README L7 dan Product-Vision, System-Architecture, P04-01-Repository | RD-T16 | IMPLEMENTED | Dokumentasi |
| RD-D10 | Jelaskan target pengguna secara ringkas. | GoTalk | README L7 dan Product-Vision, System-Architecture, P04-01-Repository | RD-T16 | IMPLEMENTED | Dokumentasi |
| RD-D11 | Jelaskan mode latihan dan mode wawancara sesuai keputusan produk. | Cakupan produk | README L100 dan README, apps/server/src/app.ts | RD-T12 | IMPLEMENTED | Dokumentasi |
| RD-D12 | Pisahkan fitur yang tersedia, direncanakan, dan di luar cakupan awal. | Cakupan produk | README L95 dan README, apps/server/src/app.ts | RD-T12 | IMPLEMENTED | Dokumentasi |
| RD-D13 | Tampilkan fase pengembangan P04. | GoTalk | README L9 dan README L9 | RD-T01 | IMPLEMENTED | Dokumentasi |
| RD-D14 | Jelaskan bahwa aplikasi saat ini masih berupa engineering foundation dengan simulasi lokal. | GoTalk | README L9 dan README, apps/server/src/app.ts | RD-T12 | IMPLEMENTED | Dokumentasi |
| RD-D15 | Jelaskan penggunaan AI untuk asistensi wawancara ketika diizinkan oleh pihak terkait. | GoTalk | README L7 dan Product-Vision, System-Architecture, P04-01-Repository | RD-T16 | IMPLEMENTED | Dokumentasi |
| RD-D16 | Jangan memasukkan harga, biaya operasional, strategi monetisasi, anggaran internal atau informasi bisnis sensitif. | Cakupan produk | README L95 dan inspection.txt | RD-T11 | IMPLEMENTED | Dokumentasi |
| RD-D17 | Tampilkan diagram arsitektur menggunakan Mermaid yang kompatibel dengan GitHub. | Implementasi lokal | README L111 dan screenshots/diagram0.png dan diagram1.png | RD-T10 | IMPLEMENTED | Dokumentasi |
| RD-D18 | Pisahkan diagram arsitektur yang telah diimplementasikan dengan arsitektur yang direncanakan. | Rencana M0 | README L121 dan screenshots/diagram0.png dan diagram1.png | RD-T10 | IMPLEMENTED | Dokumentasi |
| RD-D19 | Tampilkan tabel technology stack dengan fungsi dan status implementasi yang jelas. | Teknologi | README L136 dan README, apps/server/src/app.ts | RD-T12 | IMPLEMENTED | Dokumentasi |
| RD-D20 | Tampilkan struktur direktori repository yang aktual. Batasi hingga direktori dan berkas yang penting. | Struktur repository | README L150 dan inspection.txt | RD-T15 | IMPLEMENTED | Dokumentasi |
| RD-D21 | Tanggung jawab web, server, kontrak, unit, integrasi, E2E dan dokumentasi | Struktur repository | README L150 dan links.json | RD-T04 | IMPLEMENTED | Dokumentasi |
| RD-D22 | Dokumentasikan Node.js 26.15.1 dan pnpm 11.25.0. | Persyaratan | README L17 dan inspection.txt, node.txt | RD-T02 | IMPLEMENTED | Dokumentasi |
| RD-D23 | Jelaskan kebijakan Latest Validated LTS secara ringkas. | Teknologi | README L146 dan Product-Vision, System-Architecture, P04-01-Repository | RD-T16 | IMPLEMENTED | Dokumentasi |
| RD-D24 | Tautkan Technology Lifecycle Policy, dokumentasi runtime, dan ADR yang relevan. | Dokumentasi dan roadmap | README L258 dan links.json | RD-T09 | IMPLEMENTED | Dokumentasi |
| RD-D25 | Jadikan Windows 11, PowerShell, dan Chrome sebagai lingkungan panduan utama. | Persyaratan | README L17 dan browser.json | RD-T06 | IMPLEMENTED | Dokumentasi |
| RD-D26 | Sediakan panduan clone repository menggunakan URL resmi. | Instalasi | README L65 dan test1.txt, test8.txt | RD-T05 | IMPLEMENTED | Dokumentasi |
| RD-D27 | Versi Node, npm, pnpm, Git dan lokasi executable | Runtime Node.js | README L25 dan inspection.txt, node.txt | RD-T02 | IMPLEMENTED | Dokumentasi |
| RD-D28 | Gunakan pnpm install --frozen-lockfile sebagai perintah instalasi dependency standar. | Instalasi | README L67 dan test1.txt, test8.txt | RD-T05 | IMPLEMENTED | Dokumentasi |
| RD-D29 | Dokumentasikan instalasi Chromium sesuai konfigurasi Playwright repository. | Instalasi | README L73 dan test10.txt, test11.txt | RD-T08 | IMPLEMENTED | Dokumentasi |
| RD-D30 | Dokumentasikan pnpm dev untuk menjalankan frontend dan backend bersamaan. | Menjalankan simulasi | README L81 dan browser.json | RD-T06 | IMPLEMENTED | Dokumentasi |
| RD-D31 | Dokumentasikan pnpm dev:web dan pnpm dev:server secara terpisah. | Menjalankan simulasi | README L84 dan browser.json | RD-T06 | IMPLEMENTED | Dokumentasi |
| RD-D32 | Tampilkan alamat frontend, backend dan health endpoint berdasarkan konfigurasi aktual. | Menjalankan simulasi | README L86 dan browser.json | RD-T07 | IMPLEMENTED | Dokumentasi |
| RD-D33 | Halaman awal, health mock, tombol dan respons koneksi | Menjalankan simulasi | README L88 dan browser.json | RD-T07 | IMPLEMENTED | Dokumentasi |
| RD-D34 | Jelaskan cara menghentikan development server menggunakan Ctrl+C. | Menjalankan simulasi | README L89 dan browser.json | RD-T06 | IMPLEMENTED | Dokumentasi |
| RD-D35 | Tabel seluruh perintah root, fungsi, waktu penggunaan dan efek berkas | Perintah pengembangan | README L164 dan links.json | RD-T04 | IMPLEMENTED | Dokumentasi |
| RD-D36 | Jelaskan perbedaan lint, formatting, type checking, build, unit test, integration test, dan E2E test. | Perintah pengembangan | README L164 dan test10.txt, test11.txt | RD-T08 | IMPLEMENTED | Dokumentasi |
| RD-D37 | Jelaskan secara eksplisit bahwa pnpm check belum mencakup pnpm test:e2e berdasarkan script saat ini. | Pengujian | README L184 dan test10.txt, test11.txt | RD-T08 | IMPLEMENTED | Dokumentasi |
| RD-D38 | Sediakan urutan pemeriksaan sebelum commit. | Pengujian | README L186 dan test10.txt, test11.txt | RD-T08 | IMPLEMENTED | Dokumentasi |
| RD-D39 | Tambahkan troubleshooting apabila Node.js dan pnpm tidak sesuai. | Mengatasi kendala | README L201 dan Matriks FU, README | RD-T13 | IMPLEMENTED | Dokumentasi |
| RD-D40 | Tambahkan troubleshooting ERR_UNKNOWN_BUILTIN_MODULE dan node:sqlite akibat runtime yang tidak kompatibel. | Mengatasi kendala | README L201 dan Matriks FU, README | RD-T13 | IMPLEMENTED | Dokumentasi |
| RD-D41 | Tambahkan troubleshooting LF/CRLF, .gitattributes dan Biome. | Mengatasi kendala | README L208 dan Matriks FU, README | RD-T13 | IMPLEMENTED | Dokumentasi |
| RD-D42 | Tambahkan troubleshooting Playwright browser executable yang belum tersedia atau tidak sesuai. | Mengatasi kendala | README L215 dan Matriks FU, README | RD-T13 | IMPLEMENTED | Dokumentasi |
| RD-D43 | Tambahkan troubleshooting port 3000 dan 5173. | Mengatasi kendala | README L221 dan Matriks FU, README | RD-T13 | IMPLEMENTED | Dokumentasi |
| RD-D44 | Tambahkan troubleshooting PATH serta penjelasan bahwa .venv digunakan untuk kebutuhan Python terpisah dan tidak diperlukan untuk menjalankan aplikasi web GoTalk. | Mengatasi kendala | README L201 dan Matriks FU, README | RD-T13 | IMPLEMENTED | Dokumentasi |
| RD-D45 | Tambahkan troubleshooting sertifikat TLS dan UNABLE_TO_VERIFY_LEAF_SIGNATURE. | Mengatasi kendala | README L234 dan Matriks FU, README | RD-T13 | IMPLEMENTED | Dokumentasi |
| RD-D46 | Sediakan navigasi dokumentasi P01 sampai P04. | Dokumentasi dan roadmap | README L249 dan links.json | RD-T09 | IMPLEMENTED | Dokumentasi |
| RD-D47 | Tautkan ADR, PRD, system architecture, data model, dan dokumentasi engineering yang relevan. | Dokumentasi dan roadmap | README L254 dan links.json | RD-T09 | IMPLEMENTED | Dokumentasi |
| RD-D48 | Tautan roadmap resmi Notion | Dokumentasi dan roadmap | README L251 dan README L9 | RD-T01 | IMPLEMENTED | Dokumentasi |
| RD-D49 | Gunakan tautan relatif untuk dokumen repository. | Dokumentasi dan roadmap | README L254 dan links.json | RD-T09 | IMPLEMENTED | Dokumentasi |
| RD-D50 | Jangan menautkan laporan privat, log lokal, screenshot internal, direktori sementara atau file yang tidak tersedia di GitHub. | Dokumentasi dan roadmap | README L251 dan inspection.txt | RD-T11 | IMPLEMENTED | Dokumentasi |
| RD-D51 | Jelaskan larangan menyimpan API key dan credential di source control. | Keamanan dan privasi | README L247 dan inspection.txt | RD-T11 | IMPLEMENTED | Dokumentasi |
| RD-D52 | Jelaskan bahwa simulasi lokal saat ini tidak membutuhkan API key. | Keamanan dan privasi | README L247 dan inspection.txt | RD-T11 | IMPLEMENTED | Dokumentasi |
| RD-D53 | Tunda panduan kontribusi lengkap hingga P04-05. | Kontribusi dan lisensi | README L262 dan Product-Vision, System-Architecture, P04-01-Repository | RD-T16 | IMPLEMENTED | Dokumentasi |
| RD-D54 | Jangan menetapkan lisensi baru atau menyatakan repository open source tanpa dasar yang valid. | Kontribusi dan lisensi | README L262 dan Product-Vision, System-Architecture, P04-01-Repository | RD-T16 | IMPLEMENTED | Dokumentasi |
| RD-D55 | Pertahankan README sebagai ringkasan dan pintu masuk dokumentasi, tanpa menyalin seluruh PRD atau ADR. | Dokumentasi dan roadmap | README L249 dan Product-Vision, System-Architecture, P04-01-Repository | RD-T16 | IMPLEMENTED | Dokumentasi |
| RD-D56 | Jelaskan bahwa README perlu ditinjau ketika terdapat perubahan milestone yang memengaruhi instalasi, runtime, konfigurasi atau penggunaan aplikasi. | Kontribusi dan lisensi | README L262 dan Product-Vision, System-Architecture, P04-01-Repository | RD-T16 | IMPLEMENTED | Dokumentasi |
| FU-01 | Dokumentasi Node.js 26.15.1. | Runtime Node.js | node.txt, inspection.txt | RD-T02 dan RD-T13 | RESOLVED | Pemetaan resmi |
| FU-02 | Panduan instalasi pnpm 11.25.0. | Instalasi pnpm | pnpm.txt, test7.txt | RD-T03 dan RD-T13 | RESOLVED | Pemetaan resmi |
| FU-03 | Panduan instalasi Playwright. | Instalasi dan Mengatasi kendala | browser.json, test11.txt | RD-T08 dan RD-T13 | RESOLVED | Pemetaan resmi |
| FU-04 | Troubleshooting LF/CRLF. | Mengatasi kendala | .gitattributes dan test10.txt | RD-T08 dan RD-T13 | RESOLVED | Pemetaan resmi |
| FU-05 | Troubleshooting PATH dan Python .venv. | Persyaratan dan Mengatasi kendala | test6.txt, test7.txt dan browser.json | RD-T06 dan RD-T13 | RESOLVED | Pemetaan resmi |
| RD-FA01 | Pertahankan struktur dan substansi utama README terbaru. | Keseluruhan | Struktur lama dan kedua diagram dipertahankan | RD-T16 | DONE | Dokumentasi |
| RD-FA02 | Koreksi pemetaan FU-01 sampai FU-05 sesuai definisi resmi yang diberikan dalam prompt ini. | Panduan cepat dan kendala | Lima FU resmi di bawah | RD-T13 | DONE | Dokumentasi |
| RD-FA03 | Lengkapi panduan instalasi pnpm 11.25.0. | Instalasi pnpm | Instalasi pnpm dan pnpm.txt | RD-T03 | DONE | Dokumentasi |
| RD-FA04 | Lengkapi referensi instalasi resmi Node.js sesuai runtime proyek. | Runtime Node.js | Runtime Node.js dan node.txt | RD-T02 | DONE | Dokumentasi |
| RD-FA05 | Pertahankan troubleshooting port dan TLS. | Mengatasi kendala | Mengatasi kendala | RD-T13 | DONE | Dokumentasi |
| RD-FA06 | Perbarui matriks ketertelusuran keputusan. | Di luar README | Matriks ini | RD-T16 | DONE | Dokumentasi |
| RD-FA07 | Ulangi validasi dokumentasi dan pengujian yang terdampak. | Di luar README | commands.json dan links.json | RD-T08 | DONE | Dokumentasi |
| RD-FA08 | Lakukan commit selektif hanya terhadap README.md. | Di luar README | git diff parent ke HEAD | RD-T15 | DONE | Finalisasi |
| RD-FA09 | Lakukan push ke branch main setelah pemeriksaan sebelum publikasi berhasil. | Di luar README | sync.json | RD-T15 | DONE | Finalisasi |
| RD-FA10 | Verifikasi commit dan SHA remote. | Di luar README | sync.json | RD-T15 | DONE | Finalisasi |
| RD-FA11 | Periksa rendering aktual GitHub untuk RD-T14. | Di luar README | github.json dan sections.json | RD-T14 | DONE | Finalisasi |
| RD-FA12 | Berikan rekomendasi penutupan P04-02 apabila seluruh 16 acceptance criteria terpenuhi. | Di luar README | Laporan finalisasi | RD-T16 | DONE | Finalisasi |
| RD-FA13 | Siapkan bukti pembaruan roadmap Notion dan status FU-01 sampai FU-05. | Di luar README | Bahan Notion dalam laporan | RD-T13 | DONE | Bukti siap, pembaruan eksternal tertunda |
| RD-FA14 | Siapkan handover menuju P04-03 tanpa memulai implementasi AGENTS.md. | Di luar README | Serah terima dalam laporan | RD-T16 | DONE | Persiapan saja |
