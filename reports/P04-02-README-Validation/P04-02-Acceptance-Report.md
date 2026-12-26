# Uji penerimaan README

15 PASS · 0 FAIL · 1 BLOCKED · 0 NOT TESTED. Hasil teknis menunggu tinjauan.

| ID | Deskripsi | Metode | Harapan | Aktual | Bukti | Status | Catatan |
| --- | --- | --- | --- | --- | --- | --- | --- |
| RD-T01 | Informasi fase proyek sesuai roadmap. | Tinjau fase dan instruksi owner | P04 | P04 dan roadmap resmi | README.md L9, L219 | PASS | Lingkup README P04-02 |
| RD-T02 | Versi runtime sesuai .node-version dan engines.node. | Bandingkan pin dan terminal | 26.15.1 | Kedua pin dan node cocok | logs/test2.txt | PASS | Lingkup README P04-02 |
| RD-T03 | Package manager sesuai package.json. | Bandingkan packageManager | 11.25.0 | pnpm sesuai | logs/test4.txt | PASS | Lingkup README P04-02 |
| RD-T04 | Seluruh perintah sesuai script aktual. | Cocokkan tabel dengan package.json | Semua skrip root | 11/11, check terpisah dari E2E | logs/links.json | PASS | Lingkup README P04-02 |
| RD-T05 | Instalasi dari checkout baru berhasil. | Clone GitHub dan instalasi frozen | Instalasi bersih | Exit 0 tanpa node_modules awal | logs/test8.txt | PASS | Lingkup README P04-02 |
| RD-T06 | Frontend dan backend dapat dijalankan mengikuti README. | Jalankan pnpm dev | Dua server aktif | Frontend dan health 200 | screenshots/awal.png | PASS | Lingkup README P04-02 |
| RD-T07 | Health check dan simulasi komunikasi berhasil. | Klik tombol melalui Playwright | Health mock dan ID cocok | session.state ready, ID cocok, nol galat | logs/browser.json | PASS | Lingkup README P04-02 |
| RD-T08 | Panduan pengujian dapat dijalankan dengan berhasil. | Jalankan tiga perintah pra-commit | Semua exit 0 | 5/5 lulus, build dan diff bersih | logs/commands.json | PASS | Lingkup README P04-02 |
| RD-T09 | Seluruh tautan relatif dan anchor valid. | Bandingkan nama Git persis dan slug GitHub | Nol target hilang | 26 relatif dan 14 anchor valid | logs/links.json | PASS | Lingkup README P04-02 |
| RD-T10 | Diagram Mermaid dapat dirender. | Render Mermaid 11 dengan Chromium | Dua diagram terlihat | Dua SVG dan PNG diperiksa | screenshots/diagram0.png | PASS | Lingkup README P04-02 |
| RD-T11 | Tidak terdapat credential atau informasi lokal sensitif. | Periksa pola kunci, jalur dan tautan | Tidak ada data sensitif | Tidak ditemukan pada README | logs/final.txt | PASS | Pemindaian dasar |
| RD-T12 | Fitur yang belum tersedia tidak diklaim telah berfungsi. | Bandingkan handler dan PRD | Mock dibedakan dari rencana | M0, MVP, usulan dan penundaan dipisahkan | README.md L65–118 | PASS | Lingkup README P04-02 |
| RD-T13 | Troubleshooting mencakup FU-01 sampai FU-05. | Petakan lima kelompok kendala | Kelima topik tersedia | 5 bagian details, lihat interpretasi FU | README.md L164–211 | PASS | Nomor FU dipetakan dari topik yang tersedia |
| RD-T14 | Markdown dapat dirender dengan benar di GitHub. | Periksa halaman GitHub untuk revisi baru | Render GitHub terverifikasi | Hanya render lokal, revisi belum dipublikasikan | screenshots/README.png | BLOCKED | Perlu verifikasi setelah publikasi yang disetujui |
| RD-T15 | Tidak ada perubahan source code maupun dependency. | Periksa diff dan SHA-256 | Hanya README berubah | Lockfile identik, sumber dan konfigurasi tetap | logs/final.txt | PASS | Lingkup README P04-02 |
| RD-T16 | README konsisten dengan keputusan P01 sampai P04. | Telaah produk, ADR, PRD dan engineering | Sesuai keputusan | Target, izin, simulasi dan runtime sesuai | logs/sources.json | PASS | Lingkup README P04-02 |

## Perintah pada clone

| Perintah | Exit | ms | Log |
| --- | --- | --- | --- |
| git rev-parse HEAD | 0 | 117 | logs/test1.txt |
| node -v | 0 | 539 | logs/test2.txt |
| npm -v | 0 | 1421 | logs/test3.txt |
| pnpm -v | 0 | 1252 | logs/test4.txt |
| git --version | 0 | 79 | logs/test5.txt |
| where.exe node | 0 | 155 | logs/test6.txt |
| where.exe pnpm | 0 | 111 | logs/test7.txt |
| pnpm install --frozen-lockfile | 0 | 6975 | logs/test8.txt |
| pnpm dev + Playwright | 0 | 16452 | logs/test9.txt |
| pnpm check | 0 | 47747 | logs/test10.txt |
| pnpm test:e2e | 0 | 26878 | logs/test11.txt |
| git diff --check | 0 | 599 | logs/test12.txt |
| git status --short | 0 | 337 | logs/test13.txt |

Kedua diagram diperiksa melalui [implementasi](screenshots/diagram0.png) dan [rencana](screenshots/diagram1.png). [Pratinjau lokal](screenshots/README.png) menggunakan Marked dan Chromium. Tiga badge dan halaman Notion memberi HTTP 200. Isi privat Notion tidak diverifikasi. Pemeriksaan struktur meliputi tingkat judul, slug unik, pagar kode, inline code, jumlah kolom dan hasil render empat tabel serta lima details. Browser uji Chromium, bukan sesi Chrome manual. Shutdown otomatis menyasar pohon proses pnpm dev milik pengujian. Ctrl+C manual tidak disimulasikan.
