# Alur kontribusi GoTalk

## Mandat dan tanggung jawab

Catat tujuan, ID tugas, keputusan acuan, komponen terdampak, pengecualian, bukti yang diharapkan dan rencana pemulihan sebelum mengubah berkas. Project Owner memegang keputusan akhir. Pengembang solo melakukan review mandiri terhadap diff dan bukti, meminta peninjau lain untuk risiko yang memerlukan keahlian khusus dan mengikuti persyaratan review GitHub. ChatGPT membantu evaluasi. Codex bekerja menurut [AGENTS](../../AGENTS.md) dan [alur Codex](Codex-Workflow.md). Standar berlaku juga bagi manusia. Lihat [panduan kontribusi](../../CONTRIBUTING.md) untuk batas kontribusi eksternal.

Setiap prompt implementasi menetapkan mode per tugas. Jangan membawa izin lama ke pekerjaan berikutnya.

| Mode | Diizinkan | Batas |
|---|---|---|
| A — Review Only | Implementasi dan pengujian lokal, laporan lokal, draf publik | Tanpa publikasi branch, push, PR, merge atau deployment secara default |
| B — Review via GitHub | A ditambah laporan tersanitasi, commit dan push branch kerja serta PR sesuai mandat | Tanpa merge ke main, auto-merge atau deployment |
| C — Full Delivery | B ditambah integrasi yang secara eksplisit disetujui dan verifikasi pascamerge | Hanya bila risiko terkendali, acceptance terpenuhi dan checks serta proteksi dipatuhi |

B menjadi default jika publikasi branch diizinkan tanpa integrasi. Mode C tidak memberi izin otomatis untuk produksi, API berbayar, tindakan destruktif, sistem global, arsitektur di luar scope atau pengaturan keamanan repositori. Hentikan publikasi jika scope dilanggar atau tes wajib gagal. Isolasi bagian terhambat, catat alasan dan lanjutkan bagian independen.

## Klasifikasi risiko

Gunakan dampak tertinggi dan nilai ulang saat scope berubah. P04-05 memakai R2 dan Mode B.

| Tingkat | Contoh dan respons |
|---|---|
| R1 Low | Typo, tautan, dokumentasi rutin. Periksa isi dan navigasi. |
| R2 Moderate | UI, logika terbatas, tooling dan dokumentasi governance. Perubahan perilaku umumnya minimal R2. Uji regresi terdampak. |
| R3 High | Autentikasi, privasi, kuota, pembayaran, database, integrasi AI, akses signifikan dan dependency major. Tinjau akses, izin dan strategi pemulihan. |
| R4 Critical | Migrasi berisiko tinggi, akses produksi kritis dan operasi produksi destruktif. Wajib izin khusus, cadangan dan rencana pemulihan teruji. |

Nilai dokumentasi kewenangan dan keamanan menurut konsekuensi operasionalnya. Izin implementasi tidak memberi izin deployment.

## GitHub Flow

Main stabil tanpa develop permanen. Pisahkan pekerjaan substantif yang tidak berkaitan ke branch berbeda dan berumur pendek. Periksa status, perubahan staged serta remote. Bila ada pekerjaan lokal, lindungi dengan worktree terpisah bila diperlukan. Contoh PowerShell berikut mengasumsikan kondisi bersih, main lokal tidak menyimpang dan nama branch belum dipakai. Periksa hasil tiap langkah sebelum lanjut.

```powershell
git status --short --branch
git diff
git diff --cached
git remote -v
git fetch origin
git rev-parse origin/main
git switch main
git pull --ff-only origin main
git switch -c docs/p04-05-contributing
```

Untuk pekerjaan paralel, alternatif setelah verifikasi baseline adalah `git worktree add -b test/m0-transcription-integration ../gotalk-transcription origin/main`. Pertahankan branch sesudah merge hingga verifikasi selesai. Penghapusan memerlukan izin.

Gunakan format `<type>/<task-id>-<short-description>`. Tulis lowercase kebab-case, sertakan ID bila tersedia, hindari spasi, karakter khusus dan data sensitif. Pilih prefix sesuai tujuan.

| Prefix | Tujuan |
|---|---|
| feat/, fix/, docs/ | Fitur, koreksi dan dokumentasi |
| refactor/, test/, chore/ | Restrukturisasi, pengujian dan pemeliharaan |
| ci/, security/, perf/ | Integrasi, keamanan dan performa |
| research/, hotfix/ | Eksperimen terisolasi dan perbaikan mendesak versi rilis |

Contoh lain adalah `feat/m0-audio-capture`, `fix/m0-audio-permission` dan `research/stt-benchmark`.

## Implementasi dan matriks pengujian

Bandingkan kebutuhan dengan ADR, PRD dan implementasi aktual. Jika bertentangan, tahan bagian terkait, catat sumber, dampak dan keputusan terbaru, lalu minta penyelesaian pemilik. Batasi diff, jaga kontrak bersama dan gunakan mock. Jangan menambah dependensi tanpa izin. Untuk upgrade catat alternatif, lisensi, keamanan, ukuran, kompatibilitas dan rollback menurut [siklus teknologi](Technology-Lifecycle-Policy.md). Upgrade major membutuhkan persetujuan khusus.

`pnpm check` menjalankan lint, pemeriksaan format, typecheck, tes unit, integrasi dan build. Jalankan `pnpm test:e2e` terpisah untuk alur pengguna. Untuk R1 fokus pada bagian berubah, R2 tambah regresi konsumen, R3 tambah jalur negatif dan pemulihan, R4 simulasi pemulihan terisolasi sebelum tindakan berizin.

| Contoh perubahan | Langkah implementasi dan bukti minimum |
|---|---|
| Typo dokumentasi | Koreksi satu teks, tinjau diff dan jalankan validator ketat. |
| Dokumen engineering baru | Tambah ID, indeks dan relasi, validasi termasuk untracked, cek tampilan. |
| Bug frontend | Reproduksi, tambah tes regresi UI, jalankan pnpm check dan E2E terpisah. |
| Backend | Periksa input dan respons gagal, jalankan pnpm check termasuk integrasi. |
| Shared contracts | Tinjau kompatibilitas kedua konsumen dan jalankan pnpm check serta E2E bila alur berubah. |
| Validator atau tooling | Uji fixture valid dan rusak, jalankan tes validator dan pnpm check. |
| Upgrade dependency | Tinjau lockfile, instal ulang dengan pnpm install --frozen-lockfile, jalankan pnpm check dan regresi terkait. |
| Integrasi AI | Uji mock, timeout, batas retry, redaksi dan penolakan akses, lalu pnpm check. |
| Keamanan | Uji izin sah dan ditolak, isolasi data antarpengguna dan jalankan pnpm check. |
| Database mendatang | Simulasikan migrasi dan restore pada salinan sintetis, cek integritas dan integrasi. Belum ada perintah migrasi standar. |
| Produksi | Tahan eksekusi hingga izin khusus, identifikasi cadangan, ambang penghentian dan penanggung jawab pemulihan. |

## Dokumentasi dan staging

Ikuti [kebijakan dokumentasi](Documentation-Policy.md). Sinkronkan indeks, register, status berbukti dan laporan milestone. Contoh staging satu berkas berikut perlu disesuaikan dengan diff aktual. Ulangi git add per path yang ditinjau.

```powershell
node scripts/validate-docs.mjs --strict --include-untracked
node --test scripts/tests/validate-docs.test.mjs
git diff --check
git add -- CONTRIBUTING.md
git diff --cached --name-status
git diff --cached
git diff --cached --check
node scripts/validate-docs.mjs --strict
git write-tree
```

Tes validator wajib saat tooling dokumentasi berubah. Validator membaca working files. Untuk integritas publikasi, ekspor indeks ke direktori kosong terisolasi, inventarisasikan path yang sama di Git sementara, cocokkan tree lalu ulangi validasi dan tes sebelum instalasi. Jalankan regresi sesuai dampak. Bila log mentah masuk staging, hentikan publikasi, keluarkan hanya path terkait dari staging dengan menjaga berkas lokal dan ulangi pemeriksaan. Tangani paparan rahasia melalui kanal privat dan rotasi berizin.

## Conventional Commits

Satu perubahan logis per commit. Gunakan judul perintah bahasa Inggris yang menjelaskan perubahan aktual, scope bila membantu dan usahakan maksimal 72 karakter. Tulis alasan kompleks serta rujukan tugas atau keputusan pada body. Tandai breaking change dengan tanda seru sebelum titik dua dan jelaskan migrasi dalam footer `BREAKING CHANGE:`. Hindari informasi sensitif.

- `feat` fitur, `fix` koreksi, `docs` dokumentasi, `refactor` struktur, `test` pengujian, `perf` performa.
- `style` format, `build` proses build, `ci` integrasi, `chore` pemeliharaan, `revert` pembatalan.
- Tepat — `fix(web): handle denied microphone access` atau `docs(governance): document branch review`.
- Kurang tepat — `update`, `fix bug` dan `final` menyembunyikan maksud perubahan.

Periksa `git show --stat HEAD`, parent dan tree setelah commit. Jika hook mengubah isi, tinjau dan uji ulang. Sebelum push yang diizinkan, fetch dan pastikan remote tidak menyimpang. Cocokkan SHA lokal dan remote setelah push.

## Pull request dan review

PR adalah jalur standar. Cari PR aktif berdasarkan head dan base, gunakan kembali bila ada. Pisahkan bagian besar yang dapat direview mandiri. Gunakan draft selama pekerjaan berkembang. Isi [template](../../.github/pull_request_template.md) dengan latar, tujuan, komponen, perubahan dokumentasi, hasil aktual, risiko keamanan, privasi, biaya AI, rollback dan bukti publik. Gunakan tautan GitHub ke commit untuk review tanpa unggahan rutin.

Reviewer memeriksa diff aktual, mandat, kontrak, tes negatif, dampak pengguna, kebocoran dan kemampuan pemulihan. Catat PASS, FAIL, BLOCKED atau NOT TESTED. N/A hanya untuk pemeriksaan tidak relevan dengan alasan. Simpan kegagalan awal dan hasil uji ulang. Jangan nyatakan siap merge jika tes wajib gagal atau prasyarat belum terpenuhi.

## Integrasi dan verifikasi

Dalam Mode C yang sah, fetch ulang, bandingkan main dengan baseline, selesaikan konflik melalui review dan uji ulang hasil integrasi. Patuhi branch protection serta required checks. Jangan gunakan force push sebagai prosedur standar.

- Squash Merge menjadi default PR rutin agar satu perubahan logis mudah dibatalkan.
- Merge Commit mempertahankan riwayat branch penting. Rebase Merge opsional untuk urutan linear.
- Fast-forward langsung ke main hanya bila diizinkan secara eksplisit dan ancestry sesuai.

Setelah merge jalankan `git fetch origin`, `git ls-remote origin refs/heads/main`, `git rev-parse origin/main` dan `git rev-parse "origin/main^{tree}"`. Cocokkan SHA remote dengan hasil integrasi. Squash atau rebase dapat mengganti SHA commit. Bandingkan tree dengan hasil teruji, tinjau selisih dan ulangi tes pada checkout main. Pastikan `git ls-tree -r --name-only origin/main -- reports/` kosong. Setelah template masuk default branch, buka formulir PR baru tanpa body manual dan verifikasi isian otomatis sebelum menutup CT-T13.

## Rollback dan insiden

1. Jika regresi belum terbit, isolasi perubahan dan perbaiki dalam scope. Jika sudah terbit, catat SHA penyebab, hentikan perluasan dampak dan beri tahu pemilik melalui kanal yang sesuai.
2. Periksa dependensi, konfigurasi dan data. Untuk rollback kode yang disetujui, buat branch pemulihan dari main lalu gunakan `git revert <sha>` dengan SHA aktual untuk commit tunggal yang sudah diverifikasi. Tinjau diff dan ajukan PR. Hindari reset destruktif pada riwayat bersama.
3. Bila data terancam, lindungi cadangan terlebih dahulu. Revert kode tidak memulihkan database. Uji restore terpisah dan minta izin sebelum tindakan berisiko.
4. Ulangi tes terdampak, periksa integritas dan catat penyebab, pemulihan, dampak tersisa serta pencegahan dalam laporan tersanitasi.

## Kontribusi AI dan Definition of Done

Periksa keluaran AI terhadap diff dan eksekusi nyata. AI tidak boleh menyatakan tes yang belum dijalankan atau menyetujui atas nama pemilik. Jangan kirim kredensial, transkrip privat atau data kandidat ke prompt yang tidak sesuai maupun bukti publik. Untuk layanan berbayar minta izin, estimasi dan batas biaya. Hentikan saat batas tercapai. Ikuti [kebijakan pelaporan](Reporting-Policy.md) untuk pemisahan log privat dan bukti publik.

- [ ] Scope dan kriteria wajib sesuai keputusan, seluruh tes relevan lulus tanpa perubahan asing.
- [ ] Privasi, kredensial, dokumentasi, register, bukti, staged diff dan commit diperiksa.
- [ ] Publikasi dan integrasi yang diotorisasi diverifikasi. Risiko dan keterbatasan dicatat.
- [ ] Serah terima membedakan implementasi, pengujian, publikasi dan penerimaan akhir. Catat tindak lanjut di laporan, perbarui roadmap sesuai kewenangan setelah penerimaan dan tunggu mandat terpisah untuk milestone berikutnya.
