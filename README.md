# GoTalk

![Node.js 26.15.1](https://img.shields.io/badge/Node.js-26.15.1-287a42)
![pnpm 11.25.0](https://img.shields.io/badge/pnpm-11.25.0-b45309)
![P04 Fondasi](https://img.shields.io/badge/P04-Fondasi-2563eb)

GoTalk dikembangkan untuk membantu lulusan baru dan pencari kerja awal karier di Indonesia menyusun jawaban wawancara berdasarkan pengalaman mereka sendiri. Tujuannya agar kandidat bisa berlatih dan mendapat asistensi AI saat wawancara jika pihak terkait mengizinkannya.

**Status P04 · Fondasi engineering.** Saat ini Anda bisa menguji koneksi browser dan server lokal tanpa akun, mikrofon, atau API key. Mulai dari [panduan cepat](#panduan-cepat) untuk melihat pesan **Server terhubung · Simulasi siap**.

**Daftar isi** · [Panduan cepat](#panduan-cepat) · [Node.js](#runtime-nodejs) · [pnpm](#instalasi-pnpm) · [Cakupan](#cakupan-produk) · [Arsitektur](#arsitektur) · [Teknologi](#teknologi) · [Struktur](#struktur-repository) · [Perintah](#perintah-pengembangan) · [Pengujian](#pengujian) · [Kendala](#mengatasi-kendala) · [Keamanan](#keamanan-dan-privasi) · [Dokumentasi](#dokumentasi-dan-roadmap) · [Kontribusi](#kontribusi-dan-lisensi)

## Panduan cepat

### Persyaratan

Gunakan **Windows 11, PowerShell, Git dan Google Chrome**. Playwright menggunakan Chromium untuk tes otomatis. Jika Anda memakai pengelola versi, tetap gunakan alat tersebut untuk mengaktifkan versi proyek.

### Runtime Node.js

GoTalk menggunakan **Node.js 26.15.1**, sesuai [.node-version](.node-version) dan `engines.node` di [package.json](package.json). Lewati instalasi jika versi ini sudah aktif.

Jika diperlukan, unduh installer dari [arsip resmi Node.js 26.15.1](https://nodejs.org/dist/v26.15.1/) di [situs Node.js](https://nodejs.org/). Pilih paket sesuai sistem operasi dan arsitektur perangkat. Di Windows, lihat **Pengaturan → Sistem → Tentang → Jenis sistem**, lalu jalankan `node-v26.15.1-x64.msi` untuk x64 atau `node-v26.15.1-arm64.msi` untuk ARM64.

Buka PowerShell baru dan pastikan `node -v` menghasilkan `v26.15.1` sebelum menyiapkan pnpm.

```powershell
node -v
npm -v
where.exe node
where.exe npm
git --version
```

npm dan Git harus menampilkan versi masing-masing. Lingkungan uji memakai npm 11.21.3 dan Git 2.56.0.windows.1.

### Instalasi pnpm

Periksa apakah pnpm sudah tersedia. Jika hasilnya `11.25.0`, sesuai `packageManager` proyek, langsung lanjut ke [instalasi proyek](#instalasi).

```powershell
pnpm -v
where.exe pnpm
```

Jika pnpm belum tersedia dan Anda mengelola paket global dengan npm, jalankan perintah berikut. Jika versi lain dibutuhkan proyek lain, gunakan pengelola versi untuk menghindari penggantian global.

```powershell
npm install --global pnpm@11.25.0
```

Buka PowerShell baru. Pastikan versi Node.js tetap `v26.15.1` dan pnpm menampilkan `11.25.0`.

```powershell
node -v
pnpm -v
where.exe pnpm
```

### Instalasi

Dari folder induk tempat Anda menyimpan proyek, jalankan perintah berikut. Jika repository sudah tersedia, langsung masuk ke root GoTalk.

```powershell
git clone https://github.com/Alfdhiw/GoTalk.git
cd GoTalk
pnpm install --frozen-lockfile
```

Untuk tes browser, pasang Chromium headless shell yang sesuai dengan Playwright jika belum tersedia.

```powershell
pnpm exec playwright install chromium --only-shell
```

### Menjalankan simulasi

Dari root repository, jalankan kedua server dalam satu terminal.

```powershell
pnpm dev
```

Simulasi tidak memerlukan kunci atau file lokal. Untuk mengganti port, tetapkan GOTALK_SERVER_PORT dan GOTALK_WEB_PORT di proses bersama sebelum menjalankan `pnpm dev`. Gunakan [panduan konfigurasi](docs/engineering/Environment-Configuration.md) dan [pengelolaan kredensial](docs/engineering/Credential-Management.md). Jangan letakkan rahasia di web atau root.

Untuk melihat log terpisah, gunakan `pnpm dev:server` di satu terminal dan `pnpm dev:web` di terminal kedua sebagai pengganti `pnpm dev`.

1. Buka [frontend](http://127.0.0.1:5173) di Chrome. Halaman **Periksa kesiapan sesi** menampilkan **Belum diperiksa**.
2. Backend mendengarkan di `http://127.0.0.1:3000`. Buka [GET /api/health](http://127.0.0.1:3000/api/health). Respons HTTP 200 yang diharapkan ditampilkan di bawah.
3. Kembali ke frontend dan klik **Periksa koneksi**. Aplikasi memeriksa health lalu mengirim `POST /api/mock/status`. Server mengembalikan `session.state` dengan status `ready`. Setelah ID sesi dan perintah cocok, muncul **Server terhubung · Simulasi siap**.
4. Tekan **Ctrl+C** di setiap terminal server sebelum mengikuti [urutan pengujian](#pengujian).

```json
{"version":1,"status":"ok","mode":"mock"}
```

## Cakupan produk

| Status | Cakupan |
|---|---|
| Tersedia | Pemeriksaan koneksi HTTP dan validasi pesan simulasi lokal. |
| Direncanakan untuk latihan | Kandidat menjawab pertanyaan AI dengan suara dan meninjau kualitas jawaban. |
| Direncanakan untuk wawancara | Dengan izin, kandidat mendapat saran berdasarkan pertanyaan dari tab Google Meet. Jawaban Hibrida mengutamakan ringkasan dengan rincian sesuai kebutuhan. |
| Direncanakan untuk MVP | Akun, profil, CV PDF opsional, analitik perkembangan dan penilaian manfaat setelah wawancara. |
| Ditunda | Pembayaran dan laporan evaluasi lengkap berada di luar cakupan awal. |

## Arsitektur

### Implementasi lokal

Vite menyajikan frontend dan meneruskan permintaan API. Kedua aplikasi mengimpor skema Zod dari paket yang sama. Garis putus-putus menunjukkan impor lokal.

```mermaid
flowchart LR
    V["Vite :5173"] -->|Aset| W["React di browser"]
    W -->|HTTP /api| V
    V -->|Proxy| S["Fastify :3000"]
    S --> M["Handler mock lokal"]
    W -.-> C["Kontrak Zod"]
    S -.-> C
```

### Rencana M0

Diagram ini menunjukkan target uji dengan data simulasi. Integrasi audio dan penyedia AI belum tersedia.

```mermaid
flowchart LR
    A["Mikrofon berizin"] --> B["Chrome"]
    T["Tab Meet simulasi"] --> B
    B <-->|WebSocket sesi| S["Server GoTalk"]
    S <-->|Audio dan transkrip| D["Deepgram"]
    S <-->|Konteks dan saran| L["Model pembuat saran"]
```

Dalam latihan, mikrofon menjadi sumber suara. Dalam wawancara, tab menyediakan pertanyaan dan mikrofon opsional menyediakan jawaban kandidat untuk analisis. Lihat [arsitektur sistem](docs/architecture/System-Architecture.md) dan [keputusan audio](docs/architecture/ADR-002-Audio-Architecture.md).

## Teknologi

| Teknologi | Fungsi | Status |
|---|---|---|
| Node.js 26.15.1, pnpm 11.25.0 | Runtime dan pengelolaan workspace | Digunakan |
| TypeScript, React, Vite | Tipe, antarmuka dan server pengembangan | Digunakan |
| Fastify, Zod | API lokal dan validasi kontrak | Digunakan |
| Biome, Vitest, React Testing Library, Playwright | Pemeriksaan kode dan pengujian | Digunakan |
| WebSocket sesi, Deepgram Nova-3 Multilingual | Audio dan transkripsi | Direncanakan untuk M0 |
| PostgreSQL | Penyimpanan data | Direncanakan untuk MVP |
| Penyedia dan wilayah cloud | Deployment | Masih berupa usulan |

**Latest Validated LTS** berarti memilih patch pada jalur LTS terbaru yang didukung dan lulus validasi. **Latest Validated Technology** mengutamakan versi stabil yang telah diuji. Ikuti [.node-version](.node-version), [package.json](package.json) dan [kebijakan siklus hidup](docs/engineering/Technology-Lifecycle-Policy.md).

## Struktur repository

```text
apps/web/              Antarmuka React, proxy Vite dan tes unit UI
apps/server/           API Fastify dan respons simulasi
packages/contracts/    Skema pesan bersama dan tes unit kontrak
tests/integration/     Pengujian handler API dan kontrak
tests/e2e/             Pengujian alur pengguna lewat browser
docs/                  Keputusan produk, desain dan engineering
scripts/               Alat benchmark terpisah dari aplikasi web
pnpm-workspace.yaml    Daftar paket monorepo
pnpm-lock.yaml         Resolusi dependensi
```

## Perintah pengembangan

Semua perintah berikut dijalankan dari root. Kolom terakhir menunjukkan perubahan utama di luar cache sementara alat.

| Perintah | Fungsi | Kapan digunakan | Menulis berkas |
|---|---|---|---|
| `pnpm dev` | Menjalankan kedua aplikasi | Simulasi lokal | Tidak |
| `pnpm dev:web` | Menjalankan Vite | Memeriksa UI | Tidak |
| `pnpm dev:server` | Menjalankan Fastify dalam mode watch | Memeriksa API | Tidak |
| `pnpm lint` | Memeriksa aturan kode dengan Biome | Setelah mengedit kode | Tidak |
| `pnpm format` | Menulis ulang format dengan Biome | Saat ingin menerapkan format | **Ya, berkas sumber** |
| `pnpm typecheck` | Memeriksa tipe TypeScript tanpa emit | Setelah mengubah tipe atau kontrak | Tidak |
| `pnpm test` | Menjalankan tes unit UI dan skema | Saat mengubah komponen | Tidak |
| `pnpm test:integration` | Menguji balasan API dan penolakan pesan invalid | Saat mengubah handler | Tidak |
| `pnpm build` | Membundel web dan mengompilasi server | Memeriksa hasil kompilasi | Ya, folder `dist` |
| `pnpm check` | Menjalankan lint, cek format, tipe, unit, integrasi dan build | Sebelum commit | Ya, hasil build |
| `pnpm test:e2e` | Menjalankan kedua server dan menguji tombol lewat Chromium | Setelah server manual berhenti | Ya, hasil tes |

## Pengujian

Lihat [integrasi berkelanjutan](docs/engineering/Continuous-Integration.md) dan [diagnosis CI](docs/engineering/CI-Troubleshooting.md) untuk pemeriksaan PR pada Linux dan Windows.

**`pnpm check` belum mencakup `pnpm test:e2e`.** Sebelum commit, hentikan server lokal dan jalankan ketiganya berurutan. Periksa kesalahan sebelum melanjutkan ke perintah berikutnya.

```powershell
pnpm check
pnpm test:e2e
git diff --check
```

Untuk memeriksa format saja tanpa menulis, jalankan `pnpm exec biome format .`. Gunakan `pnpm format` hanya jika ingin menerapkan perubahan lalu tinjau diff.

## Mengatasi kendala

<details>
<summary>Versi Node.js atau pnpm berbeda, PATH dan node:sqlite</summary>

Jika pnpm tidak dikenali, ikuti [instalasi pnpm](#instalasi-pnpm) dan buka terminal baru. Jika ada beberapa instalasi Node.js, bandingkan hasil `where.exe node`, `where.exe npm` dan `where.exe pnpm` dengan `Get-Command node,npm,pnpm`. Periksa urutan PATH dan aktifkan versi proyek melalui pengelola versi Anda. Ulangi [pemeriksaan runtime](#runtime-nodejs).

Jika muncul `ERR_UNKNOWN_BUILTIN_MODULE` untuk `node:sqlite`, pastikan proses memakai Node yang sesuai sebelum mengulang instalasi terkunci. Modul bawaan ini tidak perlu dipasang dari npm. Lingkungan Python `.venv` untuk benchmark terpisah dan tidak diperlukan oleh aplikasi web.

</details>

<details>
<summary>Biome melaporkan LF atau CRLF</summary>

Periksa `git ls-files --eol` dan [.gitattributes](.gitattributes). Teks sumber menggunakan LF, sedangkan berkas CMD dan BAT menggunakan CRLF. Atur editor ke LF untuk berkas sumber yang terdampak, simpan, tinjau diff dan jalankan kembali pemeriksaan format. Pertahankan konfigurasi Git global.

</details>

<details>
<summary>Playwright tidak menemukan executable Chromium</summary>

Ulangi instalasi browser dari bagian [instalasi](#instalasi). Jika Anda menggunakan `CHROMIUM_PATH`, pastikan lokasinya menunjuk ke executable yang sesuai dengan [konfigurasi Playwright](playwright.config.ts).

</details>

<details>
<summary>Port 3000 atau 5173 terpakai</summary>

```powershell
Get-NetTCPConnection -LocalPort 3000,5173 -State Listen -ErrorAction SilentlyContinue |
  Select-Object LocalPort, OwningProcess, @{Name='Proses'; Expression={(Get-Process -Id $_.OwningProcess).ProcessName}}
```

Cocokkan PID dan nama proses dengan terminal Anda. Hentikan server milik Anda dengan Ctrl+C. Jika kepemilikan belum jelas, hubungi pemilik proses.

</details>

<details>
<summary>Validasi sertifikat TLS gagal</summary>

Untuk `UNABLE_TO_VERIFY_LEAF_SIGNATURE`, periksa waktu sistem dan rantai sertifikat bersama administrator jaringan. Jika CA yang sah sudah dipercaya Windows, gunakan sertifikat sistem Node dalam sesi PowerShell ini lalu coba lagi.

```powershell
$env:NODE_USE_SYSTEM_CA = '1'
pnpm install --frozen-lockfile
```

Pertahankan verifikasi TLS. Tutup terminal untuk mengakhiri pengaturan sesi.

</details>

## Keamanan dan privasi

Simulasi lokal tidak membutuhkan API key atau data kandidat. Jangan memasukkan kredensial, token, audio, CV atau transkrip ke Git. Tinjau perubahan sebelum commit, termasuk berkas yang tidak tercakup [.gitignore](.gitignore). Gunakan data simulasi selama pengembangan. Ikuti [aturan privasi dan izin](docs/modules/PRD-Privacy-and-Consent.md) sebelum menangani data nyata.

## Dokumentasi dan roadmap

Lihat [indeks dokumentasi](docs/INDEX.md) dan [roadmap resmi](https://app.notion.com/p/423fea28236f81a182e6e898b4c12d48) untuk progres terperinci. Akses Notion mungkin diperlukan.

| Fase | Rujukan |
|---|---|
| P01 · Produk | [Perencanaan](docs/product/README.md), [visi](docs/product/Product-Vision.md), [cakupan MVP](docs/product/Product-Scope-MVP.md), [persetujuan](docs/product/P01-Approval.md), [riwayat keputusan](docs/product/supporting/product-vision/Review-Log.md) |
| P02 · Arsitektur | [Stack](docs/architecture/ADR-001-Technology-Stack.md), [seluruh ADR](docs/architecture/), [model data](docs/architecture/Data-Model-v1.md), [tinjauan M0](docs/architecture/M0-ADR-Review.md) |
| P03 · Desain dan modul | [Arsitektur informasi](docs/design/Information-Architecture.md), [PRD utama](docs/product/PRD-Master-GoTalk.md), [PRD modul](docs/modules/), [rencana validasi M0](docs/milestones/P03-Validation-M0.md) |
| P04 · Engineering | [Fondasi repository](docs/engineering/P04-01-Repository.md), [kompatibilitas runtime](docs/engineering/P04-01A-Runtime-Compatibility.md), [kebijakan teknologi](docs/engineering/Technology-Lifecycle-Policy.md) |

## Kontribusi dan lisensi

Baca [panduan kontribusi](CONTRIBUTING.md) sebelum memulai perubahan. Tinjau README setiap kali milestone mengubah instalasi, runtime, konfigurasi atau penggunaan aplikasi. Belum ada lisensi yang ditetapkan di repository ini.
