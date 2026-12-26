# P04-01A — Kompatibilitas runtime

Tanggal evaluasi 24 Desember 2026. Perubahan diajukan untuk tinjauan Pemilik Produk.

## Latar belakang dan keputusan

Pada commit `a23792b85411aad97a5b9d23f035a1d70b5b5378`, P04-01 menghasilkan 19/21 kriteria lulus dengan 5/5 tes otomatis. Node bawaan 26.15.1 berada di luar rentang lama. Sebanyak 23 berkas CRLF menggagalkan Biome dan pemeriksaan gabungan. Chromium 1228 tidak cocok dengan Playwright yang terkunci.

RS-D01–D65 tetap berlaku. NODE-D01–D10 dan revisi FIX-D01–D18 menjadikan 24.24.0 pembanding dan mengatur pemilihan lewat [kebijakan teknologi](../../docs/engineering/Technology-Lifecycle-Policy.md). [ADR-001](../../docs/architecture/ADR-001-Technology-Stack.md) sudah mensyaratkan LTS tanpa mengunci mayor, sehingga riwayat keputusan tetap utuh.

## Bukti resmi dan matriks keputusan

Pemeriksaan 24 Desember 2026 menggunakan [indeks distribusi](https://nodejs.org/dist/index.json), [jadwal resmi](https://github.com/nodejs/Release/blob/main/schedule.json), [tahap dukungan](https://nodejs.org/en/about/previous-releases) dan [publikasi keamanan](https://nodejs.org/en/blog/vulnerability). Jalur 22 masih dalam pemeliharaan sampai 30 April 2027. Jalur 27 di indeks masih prarilis. Kandidat C identik dengan B sehingga tidak diulang.

| Kandidat | Dukungan | Hasil Windows | Keputusan |
|---|---|---|---|
| [A · 24.24.0](https://nodejs.org/en/blog/release/v24.24.0) | Krypton, Maintenance LTS hingga 30 April 2028. Rilis keamanan 7 Desember | 5/5, check, build dan simulasi lulus | Simpan sebagai jalur pemulihan |
| [B · 26.15.1](https://nodejs.org/en/blog/release/v26.15.1) | Lithium, Active LTS sejak 28 Oktober 2026, pemeliharaan mulai 20 Oktober 2027, akhir dukungan 30 April 2029 | 5/5, check, build dan simulasi lulus | Pilih patch terbaru jalur LTS tertinggi yang lolos |

Kedua salinan memakai indeks Git LF, pnpm 11.25.0, lockfile identik, skrip asli dan Fastify mock. Hanya engines.node pada salinan B disesuaikan lebih dahulu. Pengujian E2E menjalankan skrip dev kedua aplikasi. Pengujian tambahan menggunakan konfigurasi Vite dan buildApp lalu menutup Chromium, Vite serta Fastify melalui close(). Tidak ada perbandingan performa produksi.

## Persyaratan dan keterbatasan

- [pnpm](https://pnpm.io/installation) mengikuti [manifest versi 11.25.0](https://registry.npmjs.org/pnpm/11.25.0) dengan Node >=22.13. [Vite](https://vite.dev/guide/) 7.3.8 memerlukan ^20.19 atau >=22.12. [Vitest](https://vitest.dev/guide/) 4.1.12 menerima ^20, ^22 atau >=24. [Playwright](https://playwright.dev/docs/intro) 1.66.1 menetapkan >=20.
- [Biome](https://biomejs.dev/guides/getting-started/) 2.6.12 memerlukan >=14.21.3, [TypeScript](https://www.typescriptlang.org/download/) 5.9.3 >=14.17 dan [React](https://react.dev/versions) 19.3.1 >=0.10 menurut manifest terpasang. [Fastify](https://fastify.dev/docs/latest/Reference/LTS/) 5, React DOM dan [Zod](https://zod.dev/) 4 tidak menetapkan engines.node pada paket yang diuji. Hasil lokal berlaku untuk kombinasi terkunci.
- [Deepgram](https://github.com/deepgram/deepgram-js-sdk) dan [OpenAI](https://github.com/openai/openai-node) ditinjau sebatas dokumentasi. Belum ada SDK terpasang atau validasi integrasi.
- [ADR-008](../../docs/architecture/ADR-008-Cloud-and-API-Architecture.md) menunda penyedia. [Droplet](https://docs.digitalocean.com/products/droplets/) dalam contoh biaya adalah VM Linux. [Distribusi resmi](https://nodejs.org/download/release/v26.15.1/) menyediakan Linux x64. Uji image, pustaka sistem dan kapasitas tetap diperlukan saat target dipilih.

## Perubahan, aktivasi dan pemulihan

1. Kunci 26.15.1 di .node-version dan engines.node root. Paket anak tidak memiliki pin sendiri. Terminal Windows baru memakai instalasi yang sudah ada. Jalankan `where.exe node`, `node -v` dan `pnpm -v`. Pastikan v26.15.1 dan 11.25.0 sebelum instalasi. Tidak ada perubahan PATH permanen, Git global atau CI.
2. Pertahankan @types/node 24.19.5 sebagai batas API yang sudah digunakan. Kompilasi serta eksekusi lulus di kedua mayor. Tipe ini belum mencerminkan seluruh API 26. Tinjau sebelum memakai API baru. Tidak ada perubahan dependensi atau lockfile.
3. .gitattributes menentukan LF untuk teks, CRLF untuk bat dan cmd, serta mengecualikan biner. Normalisasi lokal terbatas pada berkas yang diperiksa Biome dan berkas yang diedit. Berkas lain mengikuti kebijakan pada checkout baru. Tidak ada override format.
4. Untuk P04-02 gunakan `pnpm install --frozen-lockfile`, lalu `pnpm exec playwright install chromium --only-shell` jika headless shell 1260 belum tersedia. Pertahankan cache lama. Hentikan server dev sebelum `pnpm check` dan `pnpm test:e2e`. Lihat [panduan simulasi](../../docs/engineering/P04-01-Repository.md).
5. Bila perlu kembali, simpan pekerjaan lokal dahulu. Pulihkan hanya perubahan pin ke 24.24.0 dan rentang semula >=24.14 <25 dari baseline. Aktifkan Node 24.24.0 terisolasi pada terminal proyek. Pertahankan LF untuk menghindari regresi format. Ulangi instalasi terkunci, check, E2E dan simulasi. Bila aturan akhir baris sendiri bermasalah, pulihkan aturan sebelumnya dalam salinan uji dan periksa diff sebelum menerapkannya.

| Lingkungan | Node | Tes | Total ms | Bukti |
|---|---|---|---:|---|
| A | v24.24.0 | 5/5 | 197403 | [14 hasil](logs/A.json) |
| B | v26.15.1 | 5/5 | 125092 | [14 hasil](logs/B.json) |
| Clean | v26.15.1 | 5/5 | 103162 | [14 hasil](logs/Clean.json) |
| Final | v26.15.1 | 5/5 | 83979 | [14 hasil](logs/Final.json) |

[Manifest terpasang](logs/engines.txt) · [Indeks](logs/index.json) · [Jadwal](logs/schedule.json) · [Hasil lengkap](P04-01A-Revalidation-Report.md)

Unduhan lambat saat instalasi A. Rollup mengabaikan anotasi PURE Zod. NO_COLOR diabaikan saat FORCE_COLOR aktif. Tipe Node 24 hanya mencakup API lama.
