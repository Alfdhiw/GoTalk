# P04-01 — Fondasi repository GoTalk

Pemilik Produk menyetujui RS-D01–RS-D65 pada 24 Desember 2026. Dokumen ini membedakan fondasi yang tersedia dan target implementasi berikutnya.

## Menjalankan simulasi

Ikuti [pemilihan runtime P04-01A](P04-01A-Runtime-Compatibility.md) dan [kebijakan teknologi](Technology-Lifecycle-Policy.md). Gunakan Node.js 26.15.1 dan pnpm 11.25.0. Dari root jalankan `pnpm install --frozen-lockfile` lalu `pnpm dev`. Buka http://127.0.0.1:5173 dan klik **Periksa koneksi**. Pesan **Server terhubung · Simulasi siap** menunjukkan bahwa browser menerima balasan dengan ID yang cocok dari server lokal di port 3000. Hentikan keduanya dengan Ctrl+C.

Simulasi hanya memeriksa kontrak HTTP lokal. Tidak ada pengambilan audio, panggilan AI, akun, penyimpanan atau pemotongan kuota. Endpoint simulasi hanya untuk pengembangan.

## Batas tanggung jawab

| Keputusan | Penerapan dan arah pengembangan |
|---|---|
| RS-D01–05 | Satu repository, server modular dan dokumentasi di docs. Tambahkan modul saat diperlukan. |
| RS-D06–13 | pnpm workspaces, satu lockfile, Node LTS, TypeScript strict dan perintah lintas platform. Konfigurasi bersama berada di tsconfig.base.json dan biome.json. |
| RS-D14–20 | apps/web memakai React dan Vite. State lokal untuk simulasi. Saat fitur bertambah, pisahkan halaman, fitur dan komponen bersama. Panel dan dashboard memakai tab berbeda. Floating dan Standard berbagi satu sesi. |
| RS-D21–29 | apps/server memakai Fastify. HTTP untuk pemeriksaan lokal. M0 menambahkan WebSocket dan adapter penyedia. Server mengendalikan sesi, kuota dan kredensial. |
| RS-D30–35 | packages/contracts mendefinisikan skema Zod dan versi pesan. Contoh status hanya membaca data simulasi. Saat perintah mengubah sesi, server wajib mencegah pemrosesan ganda. |
| RS-D36–43 | Vitest dan React Testing Library di dekat kode. Pengujian lintas modul di tests/integration dan Playwright di tests/e2e. Gunakan [matriks M0](../milestones/P03-Validation-M0.md) untuk pengujian produk. |
| RS-D44–55 | Perintah root dijelaskan di bawah. |
| RS-D56–65 | Pertahankan dokumentasi lama. Hindari direktori kosong dan dependensi yang belum diperlukan. Pisahkan kredensial serta konfigurasi lingkungan saat integrasi dimulai. Jangan commit audio, CV, transkrip atau rahasia. Catat perubahan arsitektur melalui ADR. |

## Pemeriksaan

- `pnpm dev:web` dan `pnpm dev:server` menjalankan aplikasi terpisah.
- `pnpm check` menjalankan lint, pemeriksaan format, typecheck, unit test, pengujian integrasi dan build. Jalankan `pnpm format` untuk merapikan kode.
- `pnpm exec playwright install chromium` lalu `pnpm test:e2e` menjalankan pemeriksaan browser. Untuk Chromium lokal, arahkan CHROMIUM_PATH ke executable. Hentikan server pengembangan sebelum tes.
- `pnpm build` menghasilkan dist di masing-masing aplikasi. Server hasil build memakai paket contracts dari workspace dan perlu dijalankan dalam struktur monorepo.

Acuan [ADR-001](../architecture/ADR-001-Technology-Stack.md), [ADR-006](../architecture/ADR-006-Application-Architecture.md) dan [ADR-009](../architecture/ADR-009-Testing-and-Observability.md).
