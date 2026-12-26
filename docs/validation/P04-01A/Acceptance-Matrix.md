# P04-01A — Matriks penerimaan

[Ringkasan dan SHA](Summary.md)

| ID | Kebutuhan | Hasil aktual | Status | Bukti tersanitasi | Catatan |
| --- | --- | --- | --- | --- | --- |
| LV-01 | Baseline Git | main dan SHA sesuai, diff terbatas pada remediasi | PASS | Git | Validasi ulang |
| LV-02 | Runtime Node.js | Node 26.15.1 memenuhi kedua pin | PASS | Versi dan manifest | Validasi ulang |
| LV-03 | Versi pnpm | pnpm 11.25.0 | PASS | CLI pnpm | Validasi ulang |
| LV-04 | Resolusi PATH | Terminal baru memakai Node sistem tanpa penggantian PATH | PASS | Pencarian executable | Validasi ulang |
| LV-05 | Instalasi terkunci | Instalasi terkunci lulus | PASS | pnpm install | Validasi ulang |
| LV-06 | Workspace | Empat proyek workspace | PASS | Daftar paket | Validasi ulang |
| LV-07 | Kontrak bersama | Kedua aplikasi menemukan contracts/src/index.ts | PASS | Resolusi impor | Validasi ulang |
| LV-08 | Lint | Lint lulus | PASS | Biome | Validasi ulang |
| LV-09 | Format | Format standar lulus | PASS | Biome | Validasi ulang |
| LV-10 | Tipe | Pemeriksaan tipe lulus | PASS | tsc | Validasi ulang |
| LV-11 | Build | Build Vite dan tsc lulus | PASS | Build workspace | Validasi ulang |
| LV-12 | Unit | Dua unit lulus | PASS | Vitest | Validasi ulang |
| LV-13 | Integrasi | Dua integrasi lulus | PASS | Vitest | Validasi ulang |
| LV-14 | E2E | Satu E2E lulus | PASS | Playwright | Validasi ulang |
| LV-15 | Frontend | Halaman awal HTTP 200 | PASS | Chromium | Validasi ulang |
| LV-16 | Health | GET health 200 dengan mode mock | PASS | GET | Validasi ulang |
| LV-17 | Komunikasi | POST mock 200 dan kedua ID cocok | PASS | POST | Validasi ulang |
| LV-18 | Konsol | Tidak ada galat konsol, jaringan atau rejection | PASS | Peristiwa browser | Validasi ulang |
| LV-19 | Isolasi mock | Hanya simulasi lokal | PASS | Tinjauan API | Validasi ulang |
| LV-20 | Kebersihan Git | Pemindaian dasar dan artefak bersih | PASS | Pindai pola | Validasi ulang |
| LV-21 | Integritas perubahan | Tidak ada perubahan di luar mandat | PASS | Status Git | Validasi ulang |
| RA-01 | Siklus resmi | Jadwal dan indeks resmi diperiksa | PASS | Indeks dan jadwal Node | Validasi ulang |
| RA-02 | Pilihan LTS | Lithium LTS terbaru yang lulus | PASS | Matriks runtime | Validasi ulang |
| RA-03 | Perbandingan runtime | Dua kandidat unik diuji dengan protokol sama | PASS | Dua salinan LF | Validasi ulang |
| RA-04 | Pin konsisten | Pin root dan .node-version sama | PASS | Manifest root | Validasi ulang |
| RA-05 | Terminal baru | Terminal baru terverifikasi | PASS | PowerShell | Validasi ulang |
| RA-06 | Kontrol dependensi | Dependensi dan hash lockfile tetap | PASS | Hash lockfile | Validasi ulang |
| RA-07 | Aturan akhir baris | Atribut LF, pengecualian Windows dan biner | PASS | Atribut Git | Validasi ulang |
| RA-08 | Format standar | Format tanpa override | PASS | Biome | Validasi ulang |
| RA-09 | Pemeriksaan gabungan | Pemeriksaan gabungan lulus | PASS | pnpm check | Validasi ulang |
| RA-10 | Chromium | Chromium berhasil diluncurkan dan ditutup | PASS | Playwright | Validasi ulang |
| RA-11 | Checkout Windows | Checkout Windows terisolasi lulus | PASS | Snapshot | Validasi ulang |
| RA-12 | Kebijakan teknologi | Kebijakan siklus hidup terdokumentasi | PASS | Dokumen siklus hidup | Validasi ulang |
| RA-13 | Rollback | Prosedur pemulihan P04-01A tersedia | PASS | Panduan runtime | Validasi ulang |
| RA-14 | Laporan terdahulu | 32 berkas lama tersedia, seluruh waktu modifikasi mendahului tugas. Daftar hash awal kosong akibat pola wildcard sehingga hanya hash akhir tersedia | PASS | Inventaris | Validasi ulang |
| RA-15 | Tanpa API berbayar | Tidak ada API berbayar dalam alur uji | PASS | Simulasi | Validasi ulang |
| RA-16 | Batas perubahan | Tidak ada perubahan sistem atau Git global, port bebas | PASS | Diff dan port | Validasi ulang |
