# P04-07 — Matriks penerimaan

[Ringkasan](Summary.md) · [Kompatibilitas](Compatibility-Matrix.md). Status per snapshot bukti. Pengujian lokal tidak membuktikan eksekusi Actions.

| ID | Metode | Harapan | Aktual | Status | Bukti atau acuan | Batasan |
|---|---|---|---|---|---|---|
| CI-T01 | Inspeksi konfigurasi | Struktur workflow valid | Empat job dan tiga needs langsung | PASS | Empat job dan tiga needs langsung | Inspeksi statis |
| CI-T02 | actionlint dan GitHub | YAML dan sintaks Actions valid | actionlint dan GitHub menerima workflow | PASS | Run 53249480851 · attempt 1 | Snapshot run awal |
| CI-T03 | Observasi Actions | Run nyata PR ke main | PR #4, pull_request ke main | PASS | Run 53249480851 · attempt 1 | Snapshot run awal |
| CI-T04 | Observasi Actions | Run baru setelah commit lanjutan | Belum terbukti | PENDING | Event synchronize | Perlu bukti run terkait |
| CI-T05 | Inspeksi konfigurasi | Trigger reopened terkonfigurasi | Daftar tipe PR | PASS | Daftar tipe PR | Inspeksi statis |
| CI-T06 | Inspeksi konfigurasi | Trigger ready_for_review terkonfigurasi | Daftar tipe PR | PASS | Daftar tipe PR | Inspeksi statis |
| CI-T07 | Observasi Actions | Push main berjalan pascamerge | Belum terbukti | PENDING | Menunggu push main | Pascaintegrasi berizin |
| CI-T08 | Observasi Actions | Dispatch manual tersedia dan terverifikasi setelah integrasi | Belum terbukti | PENDING | Menunggu dispatch | Pascaintegrasi berizin |
| CI-T09 | Observasi Actions | Push branch tanpa PR tidak memicu CI | Tidak ada run push untuk head awal sebelum PR | PASS | Daftar run push per SHA | Snapshot run awal |
| CI-T10 | Inspeksi konfigurasi | Concurrency membatalkan run PR lama sesuai konfigurasi | Grup per PR, cancel-in-progress aktif untuk PR | PASS | Grup per PR, cancel-in-progress aktif untuk PR | Pembatalan nyata belum diamati |
| CI-T11 | Audit YAML dan kode | Izin dasar read-only | contents read | PASS | contents read | Inspeksi statis |
| CI-T12 | Audit YAML dan kode | Tanpa tulis repo | Tidak ada izin write | PASS | Tidak ada izin write | Inspeksi statis |
| CI-T13 | Audit YAML dan kode | Tanpa deploy | Tidak ada deployment | PASS | Tidak ada deployment | Inspeksi statis |
| CI-T14 | Audit YAML dan kode | Tanpa OIDC | Tidak ada id-token | PASS | Tidak ada id-token | Inspeksi statis |
| CI-T15 | Audit YAML dan kode | SHA penuh seluruh action | Sembilan uses memakai SHA 40 digit | PASS | Sembilan uses memakai SHA 40 digit | Inspeksi statis |
| CI-T16 | Audit YAML dan kode | Tanpa referensi bergerak | Tag hanya komentar | PASS | Tag hanya komentar | Inspeksi statis |
| CI-T17 | Audit YAML dan kode | Tanpa pull_request_target | Pemicu pull_request | PASS | Pemicu pull_request | Inspeksi statis |
| CI-T18 | Audit YAML dan kode | Persistensi credential checkout mati | persist-credentials false | PASS | persist-credentials false | Inspeksi statis |
| CI-T19 | Audit YAML dan kode | Tanpa secret aplikasi | Tanpa referensi Secrets | PASS | Tanpa referensi Secrets | Inspeksi statis |
| CI-T20 | Audit YAML dan kode | Input PR tidak dieksekusi | Tidak ada judul atau body dalam shell | PASS | Tidak ada judul atau body dalam shell | Inspeksi statis |
| CI-T21 | Audit YAML dan kode | Tanpa data kandidat | Data mock dan fixture | PASS | Data mock dan fixture | Inspeksi statis |
| CI-T22 | Inspeksi pola log | Output bebas credential | Pola kredensial tidak ditemukan pada empat log | PASS | Run 53249480851 · attempt 1 | Snapshot run awal |
| CI-T23 | Audit YAML dan kode | Tanpa API AI berbayar | Mock lokal saja | PASS | Mock lokal saja | Inspeksi statis |
| CI-T24 | Audit YAML dan kode | Tanpa upload artifact mentah | Tanpa upload | PASS | Tanpa upload | Inspeksi statis |
| CI-T25 | Eksekusi lokal dan fixture | Baca .node-version | node-version-file di tiga job | PASS | node-version-file di tiga job | Windows lokal |
| CI-T26 | Eksekusi lokal dan fixture | engines.node cocok | Runtime cocok engines.node | PASS | Runtime cocok engines.node | Windows lokal |
| CI-T27 | Eksekusi lokal dan fixture | pnpm cocok manifest | packageManager cocok pnpm | PASS | packageManager cocok pnpm | Windows lokal |
| CI-T28 | Eksekusi lokal dan fixture | Fixture runtime berbeda ditolak | Fixture mismatch ditolak | PASS | Fixture mismatch ditolak | Windows lokal |
| CI-T29 | Observasi Actions | Frozen Linux lulus | Frozen lulus pada Ubuntu | PASS | Run 53249480851 · attempt 1 | Snapshot run awal |
| CI-T30 | Observasi Actions | Frozen Windows lulus | Frozen lulus pada Windows | PASS | Run 53249480851 · attempt 1 | Snapshot run awal |
| CI-T31 | Eksekusi lokal dan fixture | Fixture lockfile tak sinkron ditolak karena mismatch | ERR_PNPM_OUTDATED_LOCKFILE pada fixture offline | PASS | ERR_PNPM_OUTDATED_LOCKFILE pada fixture offline | Windows lokal |
| CI-T32 | Eksekusi lokal dan fixture | Lockfile tetap | Blob lockfile sama | PASS | Blob lockfile sama | Windows lokal |
| CI-T33 | Observasi Actions | Instalasi tanpa cache tambahan lulus | Instalasi kedua runner lulus tanpa cache action | PASS | Run 53249480851 · attempt 1 | Snapshot run awal |
| CI-T34 | Eksekusi lokal dan fixture | Hasil evaluasi @types/node | parseEnv dan DatabaseSync tersedia | PASS | parseEnv dan DatabaseSync tersedia | Windows lokal |
| CI-T35 | Eksekusi lokal dan fixture | Environment validator lulus | CLI working tree | PASS | CLI working tree | Windows lokal |
| CI-T36 | Eksekusi lokal dan fixture | Validator staged lulus | CLI indeks | PASS | CLI indeks | Windows lokal |
| CI-T37 | Eksekusi lokal dan fixture | Tes otomatis environment lulus | 20 tes lingkungan | PASS | 20 tes lingkungan | Windows lokal |
| CI-T38 | Eksekusi lokal dan fixture | Regresi EC-I01 lulus | Negasi web dan server ditolak | PASS | Negasi web dan server ditolak | Windows lokal |
| CI-T39 | Eksekusi lokal dan fixture | Regresi EC-I02 lulus | Perbedaan indeks terdeteksi | PASS | Perbedaan indeks terdeteksi | Windows lokal |
| CI-T40 | Eksekusi lokal dan fixture | Docs strict lulus | Validator ketat | PASS | Validator ketat | Windows lokal |
| CI-T41 | Eksekusi lokal dan fixture | Tes otomatis docs lulus | 51 tes dokumentasi | PASS | 51 tes dokumentasi | Windows lokal |
| CI-T42 | Eksekusi lokal dan fixture | Register valid | 76 entri | PASS | 76 entri | Windows lokal |
| CI-T43 | Eksekusi lokal dan fixture | Lint lulus | Biome lint | PASS | Biome lint | Windows lokal |
| CI-T44 | Eksekusi lokal dan fixture | Format check lulus | Biome format tanpa tulis | PASS | Biome format tanpa tulis | Windows lokal |
| CI-T45 | Eksekusi lokal dan fixture | Typecheck lulus | TypeScript strict | PASS | TypeScript strict | Windows lokal |
| CI-T46 | Eksekusi lokal dan fixture | Unit lulus | 2 unit | PASS | 2 unit | Windows lokal |
| CI-T47 | Eksekusi lokal dan fixture | Integrasi lulus | 2 integrasi | PASS | 2 integrasi | Windows lokal |
| CI-T48 | Eksekusi lokal dan fixture | Build produksi lulus | Build server dan web | PASS | Build server dan web | Windows lokal |
| CI-T49 | Eksekusi lokal dan fixture | Runtime setelah build lulus | 2 runtime | PASS | 2 runtime | Windows lokal |
| CI-T50 | Eksekusi lokal dan fixture | E2E Chromium lulus | 1 E2E headless | PASS | 1 E2E headless | Windows lokal |
| CI-T51 | Eksekusi lokal dan fixture | Health lulus | Health mock | PASS | Health mock | Windows lokal |
| CI-T52 | Eksekusi lokal dan fixture | Mock API lulus | API valid dan invalid | PASS | API valid dan invalid | Windows lokal |
| CI-T53 | Eksekusi lokal dan fixture | Bundle bebas penanda sintetis | Bundle dan source map bersih | PASS | Bundle dan source map bersih | Windows lokal |
| CI-T54 | Eksekusi lokal dan fixture | Tracked files tetap | Dua diff quiet | PASS | Dua diff quiet | Windows lokal |
| CI-T55 | Observasi Actions | Runner Linux lulus | Seluruh langkah Linux lulus | PASS | Run 53249480851 · attempt 1 | Snapshot run awal |
| CI-T56 | Observasi Actions | Runner Windows lulus | Seluruh langkah Windows lulus | PASS | Run 53249480851 · attempt 1 | Snapshot run awal |
| CI-T57 | Vitest dan log build | Path pendek tanpa spasi lulus | 3 tes per direktori | PASS | 3 tes per direktori | Windows lokal |
| CI-T58 | Vitest dan log build | Pendek dengan spasi lulus | 3 tes per direktori | PASS | 3 tes per direktori | Windows lokal |
| CI-T59 | Vitest dan log build | Path panjang tanpa spasi terukur | 170 karakter, 3 tes | PASS | 170 karakter, 3 tes | Windows lokal |
| CI-T60 | Vitest dan log build | Panjang dengan spasi terukur | 170 karakter, 3 tes | PASS | 170 karakter, 3 tes | Windows lokal |
| CI-T61 | Vitest dan log build | LF dan CRLF konsisten | Kontrak LF dan CRLF | PASS | Kontrak LF dan CRLF | Windows lokal |
| CI-T62 | Vitest dan log build | Separator kompatibel | Separator native, win32 dan posix | PASS | Separator native, win32 dan posix | Windows lokal |
| CI-T63 | Vitest dan log build | Warning Rollup dan Zod dievaluasi | Dua anotasi Zod lokal | PASS | Dua anotasi Zod lokal | Windows lokal |
| CI-T64 | Vitest dan log build | Cleanup fixture berhasil | Cleanup true | PASS | Cleanup true | Windows lokal |
| CI-T65 | Fixture gate Node | Semua job wajib sukses menghasilkan gate PASS | Tiga success menghasilkan 0 | PASS | Tiga success menghasilkan 0 | Simulasi terisolasi |
| CI-T66 | Fixture gate Node | Fixture failure menghasilkan gate FAIL | Failure menghasilkan 1 | PASS | Failure menghasilkan 1 | Simulasi terisolasi |
| CI-T67 | Fixture gate Node | Fixture skip tidak PASS | Skipped menghasilkan 1 | PASS | Skipped menghasilkan 1 | Simulasi terisolasi |
| CI-T68 | Fixture gate Node | Cancelled tidak PASS | Cancelled dan hasil hilang menghasilkan 1 | PASS | Cancelled dan hasil hilang menghasilkan 1 | Simulasi terisolasi |
| CI-T69 | Observasi Actions | Summary dan laporan lengkap dan aman | Ringkasan job, SHA dan laporan tersedia | PASS | Run 53249480851 · attempt 1 | Snapshot run awal |
| CI-T70 | Observasi Actions | Verifikasi seluruh check pada SHA main pascamerge | Belum terbukti | PENDING | Menunggu SHA main | Pascaintegrasi berizin |

## Register keputusan

Lokasi menunjukkan implementasi atau kebijakan. Hasil eksekusi mengikuti tabel uji di atas.

| ID | Keputusan | Lokasi |
|---|---|---|
| CI-D01 | GitHub Actions | Panduan CI dan empat job |
| CI-D02 | Runner standar GitHub-hosted | Panduan CI dan empat job |
| CI-D03 | Pertahankan monorepo | Panduan CI dan empat job |
| CI-D04 | Satu workflow utama | Panduan CI dan empat job |
| CI-D05 | Job per tanggung jawab | Panduan CI dan empat job |
| CI-D06 | Linux utama | Panduan CI dan empat job |
| CI-D07 | Windows wajib | Panduan CI dan empat job |
| CI-D08 | Tunda macOS | Panduan CI dan empat job |
| CI-D09 | Latest Validated LTS | Panduan CI dan empat job |
| CI-D10 | Pertahankan pemeriksaan lokal | Panduan CI dan empat job |
| CI-D11 | CI sebagai verifikasi independen | Panduan CI dan empat job |
| CI-D12 | Mock dan fixture sintetis | Panduan CI dan empat job |
| CI-D13 | Tanpa data kandidat nyata | Panduan CI dan empat job |
| CI-D14 | Pisahkan deployment | Panduan CI dan empat job |
| CI-D15 | Dokumentasikan batasan | Panduan CI dan empat job |
| CI-D16 | pull_request ke main | Pemicu dan concurrency |
| CI-D17 | opened | Pemicu dan concurrency |
| CI-D18 | synchronize | Pemicu dan concurrency |
| CI-D19 | reopened | Pemicu dan concurrency |
| CI-D20 | ready_for_review | Pemicu dan concurrency |
| CI-D21 | push hanya main untuk verifikasi | Pemicu dan concurrency |
| CI-D22 | workflow_dispatch manual | Pemicu dan concurrency |
| CI-D23 | Hindari duplikasi push branch dan PR | Pemicu dan concurrency |
| CI-D24 | Tanpa jadwal | Pemicu dan concurrency |
| CI-D25 | Dokumentasi tetap diuji | Pemicu dan concurrency |
| CI-D26 | Tanpa filter path yang menggantung check | Pemicu dan concurrency |
| CI-D27 | Concurrency per PR atau ref | Pemicu dan concurrency |
| CI-D28 | Batalkan run PR lama saat commit baru | Pemicu dan concurrency |
| CI-D29 | Pisahkan concurrency main dari PR | Pemicu dan concurrency |
| CI-D30 | Rekam SHA yang diuji | Pemicu dan concurrency |
| CI-D31 | Hak minimum | Permissions, checkout dan diagnosis insiden |
| CI-D32 | contents: read | Permissions, checkout dan diagnosis insiden |
| CI-D33 | Tanpa tulis repo oleh job | Permissions, checkout dan diagnosis insiden |
| CI-D34 | Tanpa tulis PR | Permissions, checkout dan diagnosis insiden |
| CI-D35 | Tanpa izin deploy | Permissions, checkout dan diagnosis insiden |
| CI-D36 | Tanpa id-token write | Permissions, checkout dan diagnosis insiden |
| CI-D37 | Jangan gunakan pull_request_target | Permissions, checkout dan diagnosis insiden |
| CI-D38 | Checkout persist-credentials false | Permissions, checkout dan diagnosis insiden |
| CI-D39 | Action resmi atau ditinjau | Permissions, checkout dan diagnosis insiden |
| CI-D40 | Pin SHA lengkap terverifikasi setiap action eksternal | Permissions, checkout dan diagnosis insiden |
| CI-D41 | Komentari versi rilis | Permissions, checkout dan diagnosis insiden |
| CI-D42 | Tanpa latest atau branch bergerak | Permissions, checkout dan diagnosis insiden |
| CI-D43 | Tanpa GitHub Secrets untuk mock | Permissions, checkout dan diagnosis insiden |
| CI-D44 | Jangan interpolasi input PR ke shell | Permissions, checkout dan diagnosis insiden |
| CI-D45 | Kode dan metadata PR tidak tepercaya | Permissions, checkout dan diagnosis insiden |
| CI-D46 | Jangan dump env | Permissions, checkout dan diagnosis insiden |
| CI-D47 | Tanpa self-hosted | Permissions, checkout dan diagnosis insiden |
| CI-D48 | Tanpa credential produksi | Permissions, checkout dan diagnosis insiden |
| CI-D49 | Jangan ubah pengaturan Actions | Permissions, checkout dan diagnosis insiden |
| CI-D50 | Dokumentasikan respons insiden | Permissions, checkout dan diagnosis insiden |
| CI-D51 | Node dari .node-version | runtime.mjs, setup action dan frozen install |
| CI-D52 | Cocokkan engines.node | runtime.mjs, setup action dan frozen install |
| CI-D53 | pnpm dari packageManager | runtime.mjs, setup action dan frozen install |
| CI-D54 | Jangan duplikasi pin dalam YAML | runtime.mjs, setup action dan frozen install |
| CI-D55 | Periksa Node aktual | runtime.mjs, setup action dan frozen install |
| CI-D56 | Periksa pnpm aktual | runtime.mjs, setup action dan frozen install |
| CI-D57 | pnpm install --frozen-lockfile | runtime.mjs, setup action dan frozen install |
| CI-D58 | Jangan ubah lockfile | runtime.mjs, setup action dan frozen install |
| CI-D59 | Jangan upgrade saat instalasi gagal | runtime.mjs, setup action dan frozen install |
| CI-D60 | Pertahankan allowBuilds | runtime.mjs, setup action dan frozen install |
| CI-D61 | Instalasi bersih tanpa cache tambahan | runtime.mjs, setup action dan frozen install |
| CI-D62 | Evaluasi cache setelah baseline | runtime.mjs, setup action dan frozen install |
| CI-D63 | Jangan bagi cache lintas kepercayaan | runtime.mjs, setup action dan frozen install |
| CI-D64 | Instalasi Linux dan Windows | runtime.mjs, setup action dan frozen install |
| CI-D65 | Mismatch runtime harus gagal jelas | runtime.mjs, setup action dan frozen install |
| CI-D66 | Jalankan validator environment checkout | governance serta windows-compatibility |
| CI-D67 | Validasi index Git | governance serta windows-compatibility |
| CI-D68 | Tes otomatis environment | governance serta windows-compatibility |
| CI-D69 | Validator docs strict | governance serta windows-compatibility |
| CI-D70 | Tes otomatis docs | governance serta windows-compatibility |
| CI-D71 | Cek register JSON | governance serta windows-compatibility |
| CI-D72 | Cek tautan internal sesuai cakupan | governance serta windows-compatibility |
| CI-D73 | Cek perlindungan .gitignore | governance serta windows-compatibility |
| CI-D74 | Regresi EC-I01 | governance serta windows-compatibility |
| CI-D75 | Regresi EC-I02 | governance serta windows-compatibility |
| CI-D76 | Fixture sintetis terisolasi | governance serta windows-compatibility |
| CI-D77 | Tanpa file credential privat | governance serta windows-compatibility |
| CI-D78 | Validator tidak mengubah sumber | governance serta windows-compatibility |
| CI-D79 | Gagal validator menggagalkan job | governance serta windows-compatibility |
| CI-D80 | Pisahkan governance dari aplikasi | governance serta windows-compatibility |
| CI-D81 | Gunakan pnpm check | pnpm check dan tes runtime |
| CI-D82 | Lint Biome | pnpm check dan tes runtime |
| CI-D83 | Format check tanpa tulis | pnpm check dan tes runtime |
| CI-D84 | Typecheck TypeScript | pnpm check dan tes runtime |
| CI-D85 | Unit | pnpm check dan tes runtime |
| CI-D86 | Integrasi | pnpm check dan tes runtime |
| CI-D87 | Build workspace | pnpm check dan tes runtime |
| CI-D88 | Runtime setelah build | pnpm check dan tes runtime |
| CI-D89 | E2E terpisah | pnpm check dan tes runtime |
| CI-D90 | Build tidak menggantikan tes | pnpm check dan tes runtime |
| CI-D91 | Verifikasi health | pnpm check dan tes runtime |
| CI-D92 | Verifikasi mock API | pnpm check dan tes runtime |
| CI-D93 | Verifikasi proxy | pnpm check dan tes runtime |
| CI-D94 | Cek penanda sintetis di bundle | pnpm check dan tes runtime |
| CI-D95 | Cek perubahan tracked setelah tes | pnpm check dan tes runtime |
| CI-D96 | Playwright E2E | linux-quality dan playwright.config.ts |
| CI-D97 | Chromium utama | linux-quality dan playwright.config.ts |
| CI-D98 | Instal Chromium dan dependensi OS | linux-quality dan playwright.config.ts |
| CI-D99 | Playwright terkunci | linux-quality dan playwright.config.ts |
| CI-D100 | Headless | linux-quality dan playwright.config.ts |
| CI-D101 | Satu worker awal | linux-quality dan playwright.config.ts |
| CI-D102 | Server lokal milik tes | linux-quality dan playwright.config.ts |
| CI-D103 | Tanpa reuse server lama | linux-quality dan playwright.config.ts |
| CI-D104 | Loopback kedua layanan | linux-quality dan playwright.config.ts |
| CI-D105 | Timeout startup terukur | linux-quality dan playwright.config.ts |
| CI-D106 | Jangan naikkan timeout tanpa diagnosis | linux-quality dan playwright.config.ts |
| CI-D107 | Nol retry baseline | linux-quality dan playwright.config.ts |
| CI-D108 | Catat kandidat flaky | linux-quality dan playwright.config.ts |
| CI-D109 | Tanpa video, trace atau screenshot mentah default | linux-quality dan playwright.config.ts |
| CI-D110 | Tanpa mikrofon, Meet, Zoom atau AI nyata | linux-quality dan playwright.config.ts |
| CI-D111 | Governance maksimal 10 menit | timeout-minutes dan dependensi job |
| CI-D112 | Linux quality maksimal 20 menit | timeout-minutes dan dependensi job |
| CI-D113 | Windows compatibility maksimal 25 menit | timeout-minutes dan dependensi job |
| CI-D114 | Gate maksimal 5 menit | timeout-minutes dan dependensi job |
| CI-D115 | Paralel job independen | timeout-minutes dan dependensi job |
| CI-D116 | Jangan batalkan job independen saat job lain gagal | timeout-minutes dan dependensi job |
| CI-D117 | Hentikan langkah dependen saat gagal | timeout-minutes dan dependensi job |
| CI-D118 | Tanpa retry tanpa batas | timeout-minutes dan dependensi job |
| CI-D119 | Catat durasi job | timeout-minutes dan dependensi job |
| CI-D120 | Tanpa runner berbayar | timeout-minutes dan dependensi job |
| CI-D121 | Label Linux eksplisit yang didukung | compatibility.mjs dan matriks kompatibilitas |
| CI-D122 | Label Windows eksplisit yang didukung | compatibility.mjs dan matriks kompatibilitas |
| CI-D123 | Verifikasi runtime keduanya | compatibility.mjs dan matriks kompatibilitas |
| CI-D124 | Verifikasi instalasi keduanya | compatibility.mjs dan matriks kompatibilitas |
| CI-D125 | Pemeriksaan utama keduanya | compatibility.mjs dan matriks kompatibilitas |
| CI-D126 | Validator environment keduanya | compatibility.mjs dan matriks kompatibilitas |
| CI-D127 | Validator docs keduanya | compatibility.mjs dan matriks kompatibilitas |
| CI-D128 | Uji separator | compatibility.mjs dan matriks kompatibilitas |
| CI-D129 | Uji LF dan CRLF | compatibility.mjs dan matriks kompatibilitas |
| CI-D130 | Windows pendek tanpa spasi | compatibility.mjs dan matriks kompatibilitas |
| CI-D131 | Pendek dengan spasi | compatibility.mjs dan matriks kompatibilitas |
| CI-D132 | Panjang tanpa spasi | compatibility.mjs dan matriks kompatibilitas |
| CI-D133 | Panjang dengan spasi | compatibility.mjs dan matriks kompatibilitas |
| CI-D134 | Bandingkan Vitest dengan Linux | compatibility.mjs dan matriks kompatibilitas |
| CI-D135 | Jangan ubah registry atau pengaturan global | compatibility.mjs dan matriks kompatibilitas |
| CI-D136 | Direktori sementara aman | compatibility.mjs dan matriks kompatibilitas |
| CI-D137 | Bersihkan fixture | compatibility.mjs dan matriks kompatibilitas |
| CI-D138 | Tanpa path absolut laptop | compatibility.mjs dan matriks kompatibilitas |
| CI-D139 | Pisahkan masalah aplikasi dan runner | compatibility.mjs dan matriks kompatibilitas |
| CI-D140 | Catat kondisi belum terbukti | compatibility.mjs dan matriks kompatibilitas |
| CI-D141 | Evaluasi FU-09 @types/node | Matriks kompatibilitas dan tindak lanjut |
| CI-D142 | Bandingkan API aktual dengan tipe | Matriks kompatibilitas dan tindak lanjut |
| CI-D143 | Uji alternatif terisolasi bila perlu | Matriks kompatibilitas dan tindak lanjut |
| CI-D144 | Tanpa upgrade major tanpa izin khusus | Matriks kompatibilitas dan tindak lanjut |
| CI-D145 | FU-10 baca .node-version | Matriks kompatibilitas dan tindak lanjut |
| CI-D146 | FU-11 bukti Linux nyata | Matriks kompatibilitas dan tindak lanjut |
| CI-D147 | FU-12 inventaris warning Rollup dan Zod | Matriks kompatibilitas dan tindak lanjut |
| CI-D148 | Pisahkan dampak fungsi dari informasi | Matriks kompatibilitas dan tindak lanjut |
| CI-D149 | Jangan sembunyikan warning | Matriks kompatibilitas dan tindak lanjut |
| CI-D150 | FU-14 matriks path Windows dan Linux | Matriks kompatibilitas dan tindak lanjut |
| CI-D151 | Bukti wajib untuk penutupan | Matriks kompatibilitas dan tindak lanjut |
| CI-D152 | Tetap terbuka jika bukti kurang | Matriks kompatibilitas dan tindak lanjut |
| CI-D153 | Catat dependency yang perlu mandat | Matriks kompatibilitas dan tindak lanjut |
| CI-D154 | Jaga lockfile utama | Matriks kompatibilitas dan tindak lanjut |
| CI-D155 | Jangan generalisasi satu runner | Matriks kompatibilitas dan tindak lanjut |
| CI-D156 | Nama job stabil ci-gate | ci-gate dan ci.test.mjs |
| CI-D157 | Periksa semua job wajib | ci-gate dan ci.test.mjs |
| CI-D158 | Evaluasi juga setelah kegagalan selama run aktif | ci-gate dan ci.test.mjs |
| CI-D159 | Tolak failure | ci-gate dan ci.test.mjs |
| CI-D160 | Tolak skip wajib | ci-gate dan ci.test.mjs |
| CI-D161 | Cancelled bukan PASS | ci-gate dan ci.test.mjs |
| CI-D162 | Tanpa continue-on-error pada pemeriksaan wajib | ci-gate dan ci.test.mjs |
| CI-D163 | Pakai exit code aktual | ci-gate dan ci.test.mjs |
| CI-D164 | Nama check stabil untuk P04-08 | ci-gate dan ci.test.mjs |
| CI-D165 | Tanpa auto-merge | ci-gate dan ci.test.mjs |
| CI-D166 | GitHub Actions Job Summary | summary.mjs dan panduan diagnosis |
| CI-D167 | Sertakan SHA, OS, Node dan pnpm | summary.mjs dan panduan diagnosis |
| CI-D168 | Hasil per kelompok | summary.mjs dan panduan diagnosis |
| CI-D169 | Durasi bila tersedia | summary.mjs dan panduan diagnosis |
| CI-D170 | URL run | summary.mjs dan panduan diagnosis |
| CI-D171 | Sanitasi laporan | summary.mjs dan panduan diagnosis |
| CI-D172 | Tanpa upload laporan mentah | summary.mjs dan panduan diagnosis |
| CI-D173 | Tanpa data pribadi atau credential di log | summary.mjs dan panduan diagnosis |
| CI-D174 | Panduan diagnosis | summary.mjs dan panduan diagnosis |
| CI-D175 | Panduan rerun | summary.mjs dan panduan diagnosis |
| CI-D176 | Panduan rollback | summary.mjs dan panduan diagnosis |
| CI-D177 | Rekam kegagalan awal | summary.mjs dan panduan diagnosis |
| CI-D178 | Pisahkan bukti lokal dan remote | summary.mjs dan panduan diagnosis |
| CI-D179 | Tanpa PASS remote dari simulasi | summary.mjs dan panduan diagnosis |
| CI-D180 | Verifikasi SHA terbaru | summary.mjs dan panduan diagnosis |
| CI-D181 | Branch ci/p04-07-continuous-integration | Serah terima, indeks dan batas Mode B |
| CI-D182 | R3 High | Serah terima, indeks dan batas Mode B |
| CI-D183 | Mode B | Serah terima, indeks dan batas Mode B |
| CI-D184 | Ubah workflow hanya dalam scope | Serah terima, indeks dan batas Mode B |
| CI-D185 | Commit dan push setelah lokal lulus | Serah terima, indeks dan batas Mode B |
| CI-D186 | Satu PR | Serah terima, indeks dan batas Mode B |
| CI-D187 | Eksekusi Actions standar dalam scope | Serah terima, indeks dan batas Mode B |
| CI-D188 | Koreksi di PR sama | Serah terima, indeks dan batas Mode B |
| CI-D189 | Maksimal tiga siklus koreksi remote lalu review manual | Serah terima, indeks dan batas Mode B |
| CI-D190 | Jangan ubah branch protection | Serah terima, indeks dan batas Mode B |
| CI-D191 | Jangan ubah Secrets | Serah terima, indeks dan batas Mode B |
| CI-D192 | Tanpa deployment | Serah terima, indeks dan batas Mode B |
| CI-D193 | Tanpa merge tanpa izin terpisah | Serah terima, indeks dan batas Mode B |
| CI-D194 | Perbarui register, indeks dan validasi | Serah terima, indeks dan batas Mode B |
| CI-D195 | Verifikasi main setelah merge berizin | Serah terima, indeks dan batas Mode B |
