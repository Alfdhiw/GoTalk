# P04-06 — Matriks penerimaan

[Ringkasan](Summary.md) · Baseline 51422fcbe1f12352c2bfe5656a196c4a15587f7f. Setiap ID dihitung sekali. Tes fixture mencakup kondisi positif dan negatif. Penolakan yang diharapkan berarti kasus lulus.

| ID | Metode | Harapan | Aktual | Bukti aman | Status | Batasan |
|---|---|---|---|---|---|---|
| EC-T01 | Fixture Node · validate-environment.test.mjs | Tanpa .env.local aplikasi siap dalam mock | Server tanpa file memberi mode mock dan port awal | Tes Node dan kode keluar | PASS | Mock sintetis |
| EC-T02 | Fixture Node · validate-environment.test.mjs dan CLI lingkungan | Contoh backend valid | Contoh server lengkap dan valid | Tes Node dan kode keluar | PASS | Mock sintetis |
| EC-T03 | Fixture Node · validate-environment.test.mjs dan CLI lingkungan | Contoh web valid | Dua port publik diterima | Tes Node dan kode keluar | PASS | Mock sintetis |
| EC-T04 | Fixture Node · validate-environment.test.mjs | Override file sintetis terbaca | File sintetis menghasilkan server 4700 dan web 5300 | Tes Node dan kode keluar | PASS | Mock sintetis |
| EC-T05 | Fixture Node · validate-environment.test.mjs | Override proses menang atas file | Proses menyelaraskan proxy dan mengalahkan file | Tes Node dan kode keluar | PASS | Mock sintetis |
| EC-T06 | Fixture Node · validate-environment.test.mjs | Port nonangka ditolak | Notasi eksponensial dan pecahan ditolak | Tes Node dan kode keluar | PASS | Mock sintetis |
| EC-T07 | Fixture Node · validate-environment.test.mjs | Port di luar batas ditolak, batas valid diterima parser | 0 dan 65536 ditolak, 1 dan 65535 diterima | Tes Node dan kode keluar | PASS | Parser, tanpa bind port istimewa |
| EC-T08 | Fixture Node · validate-environment.test.mjs | Port sama ditolak | Port identik ditolak | Tes Node dan kode keluar | PASS | Mock sintetis |
| EC-T09 | Fixture Node · validate-environment.test.mjs | Lingkungan asing ditolak | Lingkungan production ditolak | Tes Node dan kode keluar | PASS | Mock sintetis |
| EC-T10 | Fixture Node · validate-environment.test.mjs | Provider nyata ditolak | Mode nonmock ditolak sebelum listen | Tes Node dan kode keluar | PASS | Mock sintetis |
| EC-T11 | Fixture Node · validate-environment.test.mjs | Nilai wajib kosong ditolak | Port kosong ditolak | Tes Node dan kode keluar | PASS | Mock sintetis |
| EC-T12 | Fixture Node · validate-environment.test.mjs | Log level asing ditolak | Level trace ditolak | Tes Node dan kode keluar | PASS | Mock sintetis |
| EC-T13 | Fixture Node · validate-environment.test.mjs | Duplikasi contoh terdeteksi | Baris kedua untuk nama sama ditolak | Tes Node dan kode keluar | PASS | Mock sintetis |
| EC-T14 | Fixture Node · validate-environment.test.mjs | Typo GoTalk terdeteksi | Nama salah eja ditolak | Tes Node dan kode keluar | PASS | Mock sintetis |
| EC-T15 | Fixture Node · validate-environment.test.mjs | Variabel OS lain tidak mengganggu | PATH tidak mengubah default | Tes Node dan kode keluar | PASS | Mock sintetis |
| EC-T16 | Fixture Node · validate-environment.test.mjs | VITE_ berisi nama credential ditolak | Proses, .env dan file mode production ditolak | Tes Node dan kode keluar | PASS | Mock sintetis |
| EC-T17 | Dev dan build · environment-runtime.test.mjs | Penanda backend tidak diteruskan ke frontend | Halaman dan modul dev bersih | Observasi penanda dan assertion | PASS | Mock sintetis |
| EC-T18 | Dev dan build · environment-runtime.test.mjs | Cari penanda sintetis di seluruh output build termasuk source map jika ada, hasil nol | Seluruh hasil build dengan source map bersih | Observasi penanda dan assertion | PASS | Mock sintetis |
| EC-T19 | Dev dan build · environment-runtime.test.mjs | Health tidak memuat penanda | Health hanya versi, status dan mock | Observasi penanda dan assertion | PASS | Mock sintetis |
| EC-T20 | Dev dan build · environment-runtime.test.mjs | Respons error bebas penanda | Respons 400 dan galat startup bersih | Observasi penanda dan assertion | PASS | Mock sintetis |
| EC-T21 | Dev dan build · environment-runtime.test.mjs | Log startup bebas penanda | Log kedua proses bebas penanda | Observasi penanda dan assertion | PASS | Mock sintetis |
| EC-T22 | Playwright · session.spec.ts | localStorage bebas credential | localStorage kosong setelah aksi | Observasi penanda dan assertion | PASS | Mock sintetis |
| EC-T23 | Playwright · session.spec.ts | sessionStorage bebas credential | sessionStorage kosong setelah aksi | Observasi penanda dan assertion | PASS | Mock sintetis |
| EC-T24 | Dev dan build · environment-runtime.test.mjs | API key sintetis tidak mengaktifkan provider | Kunci sintetis tetap menghasilkan mock | Observasi penanda dan assertion | PASS | Mock sintetis |
| EC-T25 | Playwright · session.spec.ts | Tidak ada koneksi AI eksternal dari aplikasi | Browser hanya meminta loopback, handler mock tanpa klien eksternal | Observasi penanda dan assertion | PASS | Observasi browser dan tinjauan server, tanpa inspeksi paket |
| EC-T26 | Fixture Node · validate-environment.test.mjs | .env ignored | .env terabaikan | Tes Node dan kode keluar | PASS | Indeks saat ini dan fixture sintetis |
| EC-T27 | Fixture Node · validate-environment.test.mjs | .env.local ignored | .env.local terabaikan | Tes Node dan kode keluar | PASS | Indeks saat ini dan fixture sintetis |
| EC-T28 | Fixture Node · validate-environment.test.mjs | .env.production ignored | .env.production terabaikan | Tes Node dan kode keluar | PASS | Indeks saat ini dan fixture sintetis |
| EC-T29 | Fixture Node · validate-environment.test.mjs | .env.example kedua app dapat dilacak | Kedua contoh dapat dilacak | Tes Node dan kode keluar | PASS | Indeks saat ini dan fixture sintetis |
| EC-T30 | Fixture Node · validate-environment.test.mjs | Kunci privat sintetis ignored | PEM dan KEY terabaikan | Tes Node dan kode keluar | PASS | Indeks saat ini dan fixture sintetis |
| EC-T31 | Fixture Node · validate-environment.test.mjs | DB lokal sintetis ignored | DB dan SQLite WAL terabaikan | Tes Node dan kode keluar | PASS | Indeks saat ini dan fixture sintetis |
| EC-T32 | Fixture Node · validate-environment.test.mjs | Audio dan video mentah ignored | WAV dan MP4 terabaikan | Tes Node dan kode keluar | PASS | Indeks saat ini dan fixture sintetis |
| EC-T33 | Fixture Node · validate-environment.test.mjs | Direktori data kandidat ignored | PDF di candidate-data terabaikan | Tes Node dan kode keluar | PASS | Indeks saat ini dan fixture sintetis |
| EC-T34 | Fixture Node · validate-environment.test.mjs | Laporan mentah ignored | Bukti mentah terabaikan | Tes Node dan kode keluar | PASS | Indeks saat ini dan fixture sintetis |
| EC-T35 | Fixture Node · validate-environment.test.mjs | HAR ignored | HAR terabaikan | Tes Node dan kode keluar | PASS | Indeks saat ini dan fixture sintetis |
| EC-T36 | Fixture Node · validate-environment.test.mjs | Fixture privat tracked terdeteksi | Path privat yang dipaksa masuk indeks ditolak | Tes Node dan kode keluar | PASS | Indeks saat ini dan fixture sintetis |
| EC-T37 | Fixture Node · validate-environment.test.mjs | Dokumen resmi dan register dapat dilacak | Markdown dan JSON resmi tetap terlacak | Tes Node dan kode keluar | PASS | Indeks saat ini dan fixture sintetis |
| EC-T38 | Fixture Node · validate-environment.test.mjs dan CLI lingkungan | Validator normal lulus | Exit 0 pada tracked | Tes Node dan kode keluar | PASS | Indeks saat ini dan fixture sintetis |
| EC-T39 | Fixture Node · validate-environment.test.mjs | Validator menolak fixture negatif | Contoh rusak dan pola berisiko ditolak | Tes Node dan kode keluar | PASS | Indeks saat ini dan fixture sintetis |
| EC-T40 | Fixture Node · validate-environment.test.mjs | Staged sesuai index meski working tree berbeda | Kedua arah selisih indeks dan salinan kerja terdeteksi | Tes Node dan kode keluar | PASS | Indeks saat ini dan fixture sintetis |
| EC-T41 | Fixture Node · validate-environment.test.mjs | Untracked publik berisiko terdeteksi | Dokumen baru dengan spasi dan pola sintetis ditolak | Tes Node dan kode keluar | PASS | Indeks saat ini dan fixture sintetis |
| EC-T42 | Fixture Node · validate-environment.test.mjs | stdout dan stderr validator bebas nilai sensitif | Penanda tidak muncul di stdout atau stderr | Tes Node dan kode keluar | PASS | Indeks saat ini dan fixture sintetis |
| EC-T43 | Fixture Node · validate-environment.test.mjs dan CLI lingkungan | Semua tes validator environment lulus | 20 kasus validator dan 2 runtime lulus | Tes Node dan kode keluar | PASS | Mock sintetis |
| EC-T44 | CLI validate-docs --strict | Validator docs strict lulus | Kedua pemeriksaan ketat lulus | Hasil runner | PASS | Windows lokal |
| EC-T45 | Node · validate-docs.test.mjs | Semua tes validator docs lulus | 51 kasus unik lulus | Hasil runner | PASS | Windows lokal |
| EC-T46 | pnpm check | pnpm check lulus | Lint, format, typecheck, unit, integrasi dan build lulus | Hasil runner | PASS | Windows lokal |
| EC-T47 | Playwright · session.spec.ts | pnpm test:e2e lulus | Browser menampilkan status siap | Hasil runner | PASS | Windows lokal |
| EC-T48 | Integrasi api.test.ts dan Playwright | Health dan mock API berfungsi sesuai kontrak | Health dan kontrak perintah valid, payload salah ditolak | Hasil runner | PASS | Windows lokal |
| EC-T49 | Git dan pnpm install --frozen-lockfile | Checkout bersih dengan frozen install berhasil tanpa credential | Instalasi terkunci pada snapshot Git lulus | Snapshot dan register | PASS | Windows lokal |
| EC-T50 | Inventaris Git dan pemeriksaan ID | Ringkasan, register dan matriks lengkap serta konsisten | 71 dokumen, 135 keputusan awal, 50 kasus utama dan 10 tambahan unik | Snapshot dan register | PASS | Windows lokal |

## Ketertelusuran keputusan

| ID | Keputusan | Lokasi implementasi atau acuan kebijakan |
|---|---|---|
| EC-D01 | Fondasi konfigurasi dan kredensial lokal | Konfigurasi lingkungan · Menjalankan simulasi, manifest dan baseline |
| EC-D02 | Pisahkan konfigurasi per aplikasi | Konfigurasi lingkungan · Menjalankan simulasi, manifest dan baseline |
| EC-D03 | Pertahankan monorepo | Konfigurasi lingkungan · Menjalankan simulasi, manifest dan baseline |
| EC-D04 | Ikuti Latest Validated LTS | Konfigurasi lingkungan · Menjalankan simulasi, manifest dan baseline |
| EC-D05 | Tanpa upgrade runtime | Konfigurasi lingkungan · Menjalankan simulasi, manifest dan baseline |
| EC-D06 | Default mock | Konfigurasi lingkungan · Menjalankan simulasi, manifest dan baseline |
| EC-D07 | Berjalan tanpa kunci nyata | Konfigurasi lingkungan · Menjalankan simulasi, manifest dan baseline |
| EC-D08 | Data sintetis saja | Konfigurasi lingkungan · Menjalankan simulasi, manifest dan baseline |
| EC-D09 | Tanpa perubahan UI di luar kebutuhan | Konfigurasi lingkungan · Menjalankan simulasi, manifest dan baseline |
| EC-D10 | Pisahkan deployment produksi | Konfigurasi lingkungan · Menjalankan simulasi, manifest dan baseline |
| EC-D11 | Contoh apps/server/.env.example | Contoh kedua aplikasi dan tabel variabel |
| EC-D12 | Privat apps/server/.env.local | Contoh kedua aplikasi dan tabel variabel |
| EC-D13 | Contoh publik apps/web/.env.example | Contoh kedua aplikasi dan tabel variabel |
| EC-D14 | apps/web/.env.local hanya untuk nilai publik | Contoh kedua aplikasi dan tabel variabel |
| EC-D15 | Tanpa rahasia bersama di root | Contoh kedua aplikasi dan tabel variabel |
| EC-D16 | Jangan buat file credential nyata | Contoh kedua aplikasi dan tabel variabel |
| EC-D17 | Contoh aman, placeholder kosong bila diperlukan | Contoh kedua aplikasi dan tabel variabel |
| EC-D18 | UPPER_SNAKE_CASE | Contoh kedua aplikasi dan tabel variabel |
| EC-D19 | UTF-8 sesuai .gitattributes | Contoh kedua aplikasi dan tabel variabel |
| EC-D20 | Catat tipe, default, sensitivitas dan fungsi tiap variabel | Contoh kedua aplikasi dan tabel variabel |
| EC-D21 | GOTALK_ENV=development | Konfigurasi lingkungan, ports.ts, config.ts dan rencana layanan |
| EC-D22 | GOTALK_SERVER_PORT untuk backend | Konfigurasi lingkungan, ports.ts, config.ts dan rencana layanan |
| EC-D23 | GOTALK_WEB_PORT untuk Vite | Konfigurasi lingkungan, ports.ts, config.ts dan rencana layanan |
| EC-D24 | Host tetap 127.0.0.1 | Konfigurasi lingkungan, ports.ts, config.ts dan rencana layanan |
| EC-D25 | Port server default 3000 | Konfigurasi lingkungan, ports.ts, config.ts dan rencana layanan |
| EC-D26 | Port web default 5173 | Konfigurasi lingkungan, ports.ts, config.ts dan rencana layanan |
| EC-D27 | Gunakan /api relatif | Konfigurasi lingkungan, ports.ts, config.ts dan rencana layanan |
| EC-D28 | Sinkronkan port proxy tanpa membaca secret backend di web | Konfigurasi lingkungan, ports.ts, config.ts dan rencana layanan |
| EC-D29 | GOTALK_PROVIDER_MODE=mock | Konfigurasi lingkungan, ports.ts, config.ts dan rencana layanan |
| EC-D30 | Tolak provider nyata | Konfigurasi lingkungan, ports.ts, config.ts dan rencana layanan |
| EC-D31 | GOTALK_LOG_LEVEL=info dengan daftar izin | Konfigurasi lingkungan, ports.ts, config.ts dan rencana layanan |
| EC-D32 | Pertahankan fungsi NODE_ENV | Konfigurasi lingkungan, ports.ts, config.ts dan rencana layanan |
| EC-D33 | Jangan andalkan NODE_ENV saja untuk keamanan | Konfigurasi lingkungan, ports.ts, config.ts dan rencana layanan |
| EC-D34 | Contoh hanya variabel aktif | Konfigurasi lingkungan, ports.ts, config.ts dan rencana layanan |
| EC-D35 | Dokumentasikan terpisah rencana Deepgram, OpenAI, database, sesi, email dan pembayaran | Konfigurasi lingkungan, ports.ts, config.ts dan rencana layanan |
| EC-D36 | Utamakan Node bawaan untuk env server | config.ts, ports.ts, main.ts dan check-dev.mjs |
| EC-D37 | Gunakan konfigurasi Vite untuk web | config.ts, ports.ts, main.ts dan check-dev.mjs |
| EC-D38 | Gunakan stack terpasang tanpa dependency baru | config.ts, ports.ts, main.ts dan check-dev.mjs |
| EC-D39 | Satu titik baca server | config.ts, ports.ts, main.ts dan check-dev.mjs |
| EC-D40 | Konfigurasi bertipe TypeScript | config.ts, ports.ts, main.ts dan check-dev.mjs |
| EC-D41 | Validasi saat startup | config.ts, ports.ts, main.ts dan check-dev.mjs |
| EC-D42 | Proses mengungguli file lokal | config.ts, ports.ts, main.ts dan check-dev.mjs |
| EC-D43 | Default aman bila opsional absen | config.ts, ports.ts, main.ts dan check-dev.mjs |
| EC-D44 | Tolak nilai wajib kosong | config.ts, ports.ts, main.ts dan check-dev.mjs |
| EC-D45 | Port bilangan bulat desimal 1–65535 | config.ts, ports.ts, main.ts dan check-dev.mjs |
| EC-D46 | Tolak port web dan server identik | config.ts, ports.ts, main.ts dan check-dev.mjs |
| EC-D47 | Tolak lingkungan tak didukung | config.ts, ports.ts, main.ts dan check-dev.mjs |
| EC-D48 | Tolak boolean ambigu bila digunakan | config.ts, ports.ts, main.ts dan check-dev.mjs |
| EC-D49 | Deteksi typo GOTALK_* | config.ts, ports.ts, main.ts dan check-dev.mjs |
| EC-D50 | Abaikan variabel OS tak terkait | config.ts, ports.ts, main.ts dan check-dev.mjs |
| EC-D51 | Galat aman tanpa nilai | config.ts, ports.ts, main.ts dan check-dev.mjs |
| EC-D52 | Gagal sebelum listen untuk konfigurasi fatal | config.ts, ports.ts, main.ts dan check-dev.mjs |
| EC-D53 | Tanpa perubahan env global | config.ts, ports.ts, main.ts dan check-dev.mjs |
| EC-D54 | Isolasi konfigurasi tes | config.ts, ports.ts, main.ts dan check-dev.mjs |
| EC-D55 | Selaraskan dev, start dan test | config.ts, ports.ts, main.ts dan check-dev.mjs |
| EC-D56 | Anggap VITE_* publik | public-config.ts, vite.config.ts, session.spec.ts dan tes runtime |
| EC-D57 | Tolak credential berprefix VITE_ | public-config.ts, vite.config.ts, session.spec.ts dan tes runtime |
| EC-D58 | Tanpa API key di kode web | public-config.ts, vite.config.ts, session.spec.ts dan tes runtime |
| EC-D59 | Tanpa credential di localStorage | public-config.ts, vite.config.ts, session.spec.ts dan tes runtime |
| EC-D60 | Tanpa credential di sessionStorage | public-config.ts, vite.config.ts, session.spec.ts dan tes runtime |
| EC-D61 | Tanpa credential di URL atau query | public-config.ts, vite.config.ts, session.spec.ts dan tes runtime |
| EC-D62 | Health bebas credential | public-config.ts, vite.config.ts, session.spec.ts dan tes runtime |
| EC-D63 | Error web bebas credential | public-config.ts, vite.config.ts, session.spec.ts dan tes runtime |
| EC-D64 | Jangan injeksikan process.env keseluruhan | public-config.ts, vite.config.ts, session.spec.ts dan tes runtime |
| EC-D65 | Daftar izin konfigurasi publik | public-config.ts, vite.config.ts, session.spec.ts dan tes runtime |
| EC-D66 | Loopback saja | public-config.ts, vite.config.ts, session.spec.ts dan tes runtime |
| EC-D67 | Jangan bind 0.0.0.0 | public-config.ts, vite.config.ts, session.spec.ts dan tes runtime |
| EC-D68 | Jaga CORS | public-config.ts, vite.config.ts, session.spec.ts dan tes runtime |
| EC-D69 | Uji bundle dengan penanda sintetis | public-config.ts, vite.config.ts, session.spec.ts dan tes runtime |
| EC-D70 | Pertahankan kontrak mock | public-config.ts, vite.config.ts, session.spec.ts dan tes runtime |
| EC-D71 | Pertahankan aturan relevan | .gitignore, validate-environment.mjs dan fixture Git |
| EC-D72 | Abaikan variasi env privat | .gitignore, validate-environment.mjs dan fixture Git |
| EC-D73 | Izinkan hanya contoh aman | .gitignore, validate-environment.mjs dan fixture Git |
| EC-D74 | Lindungi kunci dan sertifikat privat | .gitignore, validate-environment.mjs dan fixture Git |
| EC-D75 | Lindungi credential cloud dan service account | .gitignore, validate-environment.mjs dan fixture Git |
| EC-D76 | Lindungi DB lokal dan sidecar | .gitignore, validate-environment.mjs dan fixture Git |
| EC-D77 | Lindungi audio dan video mentah | .gitignore, validate-environment.mjs dan fixture Git |
| EC-D78 | CV, transkrip dan data wawancara di direktori privat | .gitignore, validate-environment.mjs dan fixture Git |
| EC-D79 | Lindungi log dan hasil mentah | .gitignore, validate-environment.mjs dan fixture Git |
| EC-D80 | Lindungi HAR dan debug jaringan | .gitignore, validate-environment.mjs dan fixture Git |
| EC-D81 | Pertahankan /reports/ | .gitignore, validate-environment.mjs dan fixture Git |
| EC-D82 | Tanpa blokir global PDF, JSON, TXT atau Markdown | .gitignore, validate-environment.mjs dan fixture Git |
| EC-D83 | Verifikasi git check-ignore | .gitignore, validate-environment.mjs dan fixture Git |
| EC-D84 | Audit tracked terpisah | .gitignore, validate-environment.mjs dan fixture Git |
| EC-D85 | Jangan hapus atau tulis ulang riwayat | .gitignore, validate-environment.mjs dan fixture Git |
| EC-D86 | Pisahkan credential per lingkungan | Pengelolaan kredensial · Siklus hidup berizin |
| EC-D87 | Hak minimum | Pengelolaan kredensial · Siklus hidup berizin |
| EC-D88 | Masa berlaku terbatas bila tersedia | Pengelolaan kredensial · Siklus hidup berizin |
| EC-D89 | Simpan hanya di lokasi privat yang disetujui | Pengelolaan kredensial · Siklus hidup berizin |
| EC-D90 | Hindari riwayat perintah | Pengelolaan kredensial · Siklus hidup berizin |
| EC-D91 | Tanpa secret dalam prompt atau chat | Pengelolaan kredensial · Siklus hidup berizin |
| EC-D92 | Tanpa secret dalam screenshot dan laporan | Pengelolaan kredensial · Siklus hidup berizin |
| EC-D93 | Dokumentasikan pembuatan | Pengelolaan kredensial · Siklus hidup berizin |
| EC-D94 | Dokumentasikan rotasi | Pengelolaan kredensial · Siklus hidup berizin |
| EC-D95 | Dokumentasikan pencabutan | Pengelolaan kredensial · Siklus hidup berizin |
| EC-D96 | Dokumentasikan respons kebocoran | Pengelolaan kredensial · Siklus hidup berizin |
| EC-D97 | Dahulukan pencabutan sebelum pembersihan repo | Pengelolaan kredensial · Siklus hidup berizin |
| EC-D98 | Jangan rotasi tanpa mandat | Pengelolaan kredensial · Siklus hidup berizin |
| EC-D99 | Evaluasi 90 hari dan saat insiden | Pengelolaan kredensial · Siklus hidup berizin |
| EC-D100 | Tunda secret manager produksi hingga keputusan infrastruktur | Pengelolaan kredensial · Siklus hidup berizin |
| EC-D101 | Buat scripts/validate-environment.mjs | validate-environment.mjs, tes validator dan pemeriksaan lokal |
| EC-D102 | Read-only | validate-environment.mjs, tes validator dan pemeriksaan lokal |
| EC-D103 | Periksa struktur contoh | validate-environment.mjs, tes validator dan pemeriksaan lokal |
| EC-D104 | Periksa tipe dan variabel wajib | validate-environment.mjs, tes validator dan pemeriksaan lokal |
| EC-D105 | Deteksi duplikasi contoh | validate-environment.mjs, tes validator dan pemeriksaan lokal |
| EC-D106 | Deteksi nama credential frontend | validate-environment.mjs, tes validator dan pemeriksaan lokal |
| EC-D107 | Deteksi pola credential berisiko di tracked | validate-environment.mjs, tes validator dan pemeriksaan lokal |
| EC-D108 | Temukan file privat tracked | validate-environment.mjs, tes validator dan pemeriksaan lokal |
| EC-D109 | Cek aturan ignore | validate-environment.mjs, tes validator dan pemeriksaan lokal |
| EC-D110 | Mode --staged | validate-environment.mjs, tes validator dan pemeriksaan lokal |
| EC-D111 | Mode --include-untracked dalam scope | validate-environment.mjs, tes validator dan pemeriksaan lokal |
| EC-D112 | Audit rutin tidak membaca isi credential privat ignored | validate-environment.mjs, tes validator dan pemeriksaan lokal |
| EC-D113 | Jangan cetak nilai | validate-environment.mjs, tes validator dan pemeriksaan lokal |
| EC-D114 | Exit code untuk CI | validate-environment.mjs, tes validator dan pemeriksaan lokal |
| EC-D115 | Tes otomatis negatif dan positif dengan fixture sintetis | validate-environment.mjs, tes validator dan pemeriksaan lokal |
| EC-D116 | Pisahkan validator dokumentasi | validate-environment.mjs, tes validator dan pemeriksaan lokal |
| EC-D117 | Jelaskan false positive dan false negative | validate-environment.mjs, tes validator dan pemeriksaan lokal |
| EC-D118 | Siapkan perintah CI, tanpa workflow baru | validate-environment.mjs, tes validator dan pemeriksaan lokal |
| EC-D119 | Buat docs/engineering/Environment-Configuration.md | Panduan engineering, README, AGENTS, CONTRIBUTING dan register |
| EC-D120 | Buat docs/engineering/Credential-Management.md | Panduan engineering, README, AGENTS, CONTRIBUTING dan register |
| EC-D121 | Perbarui README dan setup lokal | Panduan engineering, README, AGENTS, CONTRIBUTING dan register |
| EC-D122 | Sinkronkan AGENTS.md dan CONTRIBUTING.md bila perlu | Panduan engineering, README, AGENTS, CONTRIBUTING dan register |
| EC-D123 | Perbarui docs/INDEX.md dan docs/Document-Registry.json | Panduan engineering, README, AGENTS, CONTRIBUTING dan register |
| EC-D124 | Perbarui docs/validation/INDEX.md | Panduan engineering, README, AGENTS, CONTRIBUTING dan register |
| EC-D125 | Buat docs/validation/P04-06/Summary.md dan Acceptance-Matrix.md | Panduan engineering, README, AGENTS, CONTRIBUTING dan register |
| EC-D126 | Bukti mentah tetap lokal | Ringkasan · Batas publikasi dan serah terima |
| EC-D127 | Branch security/p04-06-environment-configuration | Ringkasan · Batas publikasi dan serah terima |
| EC-D128 | R3 High | Ringkasan · Batas publikasi dan serah terima |
| EC-D129 | Mode B untuk implementasi dan publikasi branch | Ringkasan · Batas publikasi dan serah terima |
| EC-D130 | Uji CT-T13 pada formulir lokal sebelum PR | Ringkasan · Batas publikasi dan serah terima |
| EC-D131 | Jangan buat PR otomatis lewat API sebelum uji | Ringkasan · Batas publikasi dan serah terima |
| EC-D132 | Tanpa merge tanpa izin terpisah | Ringkasan · Batas publikasi dan serah terima |
| EC-D133 | Tanpa deploy atau API berbayar | Ringkasan · Batas publikasi dan serah terima |
| EC-D134 | Tanpa perubahan GitHub Secrets atau pengaturan repo | Ringkasan · Batas publikasi dan serah terima |
| EC-D135 | Rollback terdokumentasi dan clean checkout | Ringkasan · Batas publikasi dan serah terima |


## Penerimaan tambahan pada PR #3

| ID | Metode | Harapan | Aktual | Bukti aman | Status | Batasan |
|---|---|---|---|---|---|---|
| EC-AT01 | Kontrol dan negasi web | Tolak pengecualian privat | Kontrol 0, negasi 1 | effective-ignore apps/web/.env.local | PASS | Fixture sintetis |
| EC-AT02 | Kontrol dan negasi server | Tolak pengecualian privat | Kontrol 0, negasi 1 | effective-ignore apps/server/.env.local | PASS | Fixture sintetis |
| EC-AT03 | Stage aturan anak, pulihkan salinan kerja | Indeks tetap ditolak | Normal 0, staged 1 | Fixture kedua aplikasi | PASS | Fixture sintetis |
| EC-AT04 | Hapus aturan sqlite3 hanya di indeks | Normal lulus, staged menolak | 0 dan 1 | Probe sample.sqlite3 | PASS | Fixture sintetis |
| EC-AT05 | Hapus aturan sqlite3 hanya di salinan kerja | Staged lulus, normal menolak | 0 dan 1 | Probe sample.sqlite3 | PASS | Fixture sintetis |
| EC-AT06 | Uji db, sqlite, sqlite3, wal, shm dan journal | Semua terlindungi, pelemahan ditolak | Git mengabaikan 12 sampel, negasi ditolak | Fixture database dan sidecar | PASS | Fixture sintetis |
| EC-AT07 | Bandingkan direktori privat dan berkas publik | Lindungi cloud dan kandidat, izinkan dokumen | Negasi privat dan blokir ekstensi publik ditolak | Git dan validator pada fixture | PASS | Fixture sintetis |
| EC-AT08 | Samakan snapshot untuk kontrol dan pelanggaran | Hasil sama per pasangan | Kontrol 0/0, negasi 1/1 | Fixture bertingkat web dan server | PASS | Fixture sintetis |
| EC-AT09 | Bandingkan status, isi, bytes dan entri indeks | Tidak berubah pada 0, 1 atau 2 | Identik termasuk konflik indeks | Assertion sebelum dan sesudah | PASS | Fixture sintetis |
| EC-AT10 | Checkout terisolasi dari commit kandidat | Instalasi terkunci dan seluruh suite lulus | Semua perintah keluar 0 | Git tree, pnpm, Node dan Playwright | PASS | Windows lokal |

## Bukti koreksi

- EC-FA01 — Probe Git efektif pada root dan direktori aturan
- EC-FA02 — Kontrol web, server dan dua contoh publik
- EC-FA03 — Aturan baru, spasi serta negasi aman dan berbahaya
- EC-FA04 — Inventaris mode, stage dan blob dari satu ls-files, konflik ditolak
- EC-FA05 — verifyIgnore dipakai semua mode dan isi staged tetap diaudit
- EC-FA06 — privateSamples, sidecar, dokumen dan data kandidat
- EC-FA07 — Repositori sementara, lingkungan terisolasi, NUL dan cleanup finally
- EC-FA08 — Tujuh tes tambahan di validate-environment.test.mjs
- EC-FA09 — Perbandingan status, isi dan indeks sebelum dan sesudah
- EC-FA10 — Filter privat sebelum baca, uji junction dan penanda keluaran
- EC-FA11 — Uji ulang 50 kasus utama dengan fixture, runtime dan browser
- EC-FA12 — Instalasi terkunci dan suite pada tree kandidat
- EC-FA13 — Reproduksi dan batasan di ringkasan
- EC-FA14 — Observasi pemilik dan riwayat di kedua milestone
- EC-FA15 — Indeks, register, matriks dan ringkasan tersinkronisasi
- EC-FA16 — Gerbang publikasi branch yang sama, bukti SHA eksternal di serah terima

Pada 31 Desember 2026 pemilik mengonfirmasi bahwa template terisi otomatis sebelum pengisian manual. Observasi pemilik dicatat dalam [PR #3](https://github.com/Alfdhiw/GoTalk/pull/3). CT-T13 PASS pascamerge membawa hasil P04-05 dari 39 PASS dan 1 BLOCKED menjadi 40/40 PASS. EC-T13 menguji duplikasi variabel secara terpisah.
