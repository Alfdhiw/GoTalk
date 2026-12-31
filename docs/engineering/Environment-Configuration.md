# Konfigurasi lingkungan GoTalk

## Menjalankan simulasi

Gunakan Node.js 26.15.1 dan pnpm 11.25.0 sesuai [siklus teknologi](Technology-Lifecycle-Policy.md). Dari root monorepo jalankan `pnpm install --frozen-lockfile` lalu `pnpm dev`. Server mock dan web berjalan tanpa akun, kunci atau berkas lokal. Panduan ini hanya untuk pengembangan dan pengujian lokal. Deployment produksi memerlukan keputusan tersendiri.

Contoh aktif ada di `apps/server/.env.example` dan `apps/web/.env.example`. Bila perlu, salin contoh masing-masing ke `.env.local` di aplikasi yang sama tanpa menimpa berkas lama. Gunakan UTF-8 dan nama UPPER_SNAKE_CASE. Hindari berkas bersama di root. Server membaca berkas privatnya melalui modul konfigurasi Node. Web hanya membaca dua port publik di direktori web. Jangan pernah menaruh rahasia di web. Hentikan kedua proses dan jalankan kembali setelah mengubah konfigurasi.

| Variabel | Tipe dan nilai awal | Lokasi dan sensitivitas | Fungsi |
|---|---|---|---|
| GOTALK_ENV | enum development | server, internal | development atau test |
| GOTALK_SERVER_PORT | desimal 3000 | server dan tooling web, publik | listen backend dan target proxy |
| GOTALK_WEB_PORT | desimal 5173 | tooling web, publik | port Vite dan pemeriksaan benturan pada proses bersama |
| GOTALK_PROVIDER_MODE | enum mock | server, internal | hanya simulasi, provider nyata ditolak |
| GOTALK_LOG_LEVEL | enum info | server, internal | debug dan info menampilkan kesiapan, warn, error dan silent meniadakannya. Galat fatal tetap generik. |
| NODE_ENV | string bawaan runtime | proses, nonrahasia | biarkan Node dan Vite menentukan perilaku alat. Otorisasi provider tidak bergantung pada nilai ini. |

Override proses mengungguli file, lalu default. Nilai aktif kosong, enum asing, typo GOTALK_ dan port non-desimal, di luar 1–65535 atau sama ditolak sebelum listen. Tidak ada flag boolean. Untuk pindah port gunakan satu pasangan override bersama di PowerShell dalam terminal khusus yang baru dibuka.

```powershell
$env:GOTALK_SERVER_PORT = '4300'
$env:GOTALK_WEB_PORT = '5300'
pnpm dev
```

Setelah Ctrl+C tutup terminal khusus agar override proses berakhir. Jangan mengatur variabel global. Buka http://127.0.0.1:5300/api/health untuk memeriksa proxy. Saat menjalankan proses terpisah, samakan override di kedua terminal. `pnpm dev` memeriksa kesesuaian port efektif kedua aplikasi sebelum memulai. Jika berbeda, selaraskan file atau pilih override bersama. Vite berhenti jika port sibuk. Kedua aplikasi hanya memakai loopback 127.0.0.1. API browser memakai /api relatif tanpa membuka CORS lintas asal.

## Batas web

Anggap seluruh VITE_* publik. Daftar izin untuk nilai yang diekspos ke JavaScript klien kosong. Vite menolak prefix tersebut pada proses, serta menolak konfigurasi tambahan dalam .env, .env.mode dan .env.mode.local untuk mode aktif. Gunakan hanya file lokal web dengan dua nama port yang diizinkan. Port tooling tidak diinjeksi ke bundle. Jangan gunakan kunci dalam URL, query, penyimpanan browser atau pesan galat.

## Verifikasi dan rollback

- Dev dan `pnpm --filter @gotalk/server start` memakai konfigurasi sama. Jalankan `pnpm check` sebelum start untuk menghasilkan dist. Playwright menggunakan port awal, test dan mock. Pastikan kedua port bebas.
- Jalankan `node --test scripts/tests/validate-environment.test.mjs`, lalu setelah build jalankan `node --test scripts/tests/environment-runtime.test.mjs` dan `pnpm test:e2e`. Gunakan checkout terisolasi tanpa file pribadi.
- Bila startup gagal, periksa nama, tipe, konflik dan port terpakai tanpa mencetak nilai. Hentikan proses sendiri, pulihkan konfigurasi lokal terakhir secara privat atau kembali ke default. Untuk regresi terbit, tinjau SHA dan ajukan revert melalui PR berizin. Ulangi validasi, build, health dan E2E. Revert kode tidak mencabut kredensial.

Lihat [pengelolaan kredensial](Credential-Management.md) dan [alur kontribusi](Contribution-Workflow.md).
