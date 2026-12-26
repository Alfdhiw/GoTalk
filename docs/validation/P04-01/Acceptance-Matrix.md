# P04-01 — Matriks penerimaan

[Ringkasan dan SHA](Summary.md)

| ID | Kebutuhan | Hasil aktual | Status | Bukti tersanitasi | Catatan |
| --- | --- | --- | --- | --- | --- |
| LV-01 | Baseline Git | main sesuai baseline | PASS | Git | Uji awal |
| LV-02 | Runtime Node.js | Node 26.15.1 di luar rentang lama | FAIL | Versi dan manifest | Diselesaikan di P04-01A |
| LV-03 | Versi pnpm | pnpm 11.25.0 | PASS | CLI pnpm | Uji awal |
| LV-04 | Resolusi PATH | Satu Node sistem terdeteksi | PASS | Pencarian executable | Uji awal |
| LV-05 | Instalasi terkunci | Instalasi frozen berhasil | PASS | pnpm install | Uji awal |
| LV-06 | Workspace | Empat proyek | PASS | Daftar paket | Uji awal |
| LV-07 | Kontrak bersama | Kedua aplikasi menemukan kontrak | PASS | Resolusi impor | Uji awal |
| LV-08 | Lint | Biome lulus | PASS | Biome | Uji awal |
| LV-09 | Format | 23 berkas CRLF ditolak | FAIL | Biome | Diselesaikan di P04-01A |
| LV-10 | Tipe | TypeScript lulus | PASS | tsc | Uji awal |
| LV-11 | Build | Vite dan tsc selesai | PASS | Build workspace | Uji awal |
| LV-12 | Unit | 2 dari 2 | PASS | Vitest | Uji awal |
| LV-13 | Integrasi | 2 dari 2 | PASS | Vitest | Uji awal |
| LV-14 | E2E | 1 dari 1 setelah pemasangan browser | PASS | Playwright | Uji awal |
| LV-15 | Frontend | HTTP 200 | PASS | Chromium | Uji awal |
| LV-16 | Health | HTTP 200 mode mock | PASS | GET | Uji awal |
| LV-17 | Komunikasi | Dua ID cocok | PASS | POST | Uji awal |
| LV-18 | Konsol | Nol galat teramati | PASS | Peristiwa browser | Uji awal |
| LV-19 | Isolasi mock | Simulasi lokal | PASS | Tinjauan API | Uji awal |
| LV-20 | Kebersihan Git | Tanpa temuan pola kunci pada sumber | PASS | Pindai pola | Uji awal |
| LV-21 | Integritas perubahan | Diff sumber kosong | PASS | Status Git | Uji awal |
