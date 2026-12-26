# Lingkungan Windows • 24 Desember 2026

Windows 11 Home Single Language x64 10.0.26300, Git 2.56.0.windows.1, npm 11.21.3. Port 5173 dan 3000 bebas sebelum uji. Folder .venv dan Scripts/python.exe tersedia, VIRTUAL_ENV tidak aktif. Python tidak dijalankan.

- where.exe node menemukan satu executable di C:\Program Files\nodejs\node.exe, v26.15.1. Tidak sesuai engines >=24.14 <25 atau .node-version 24.24.0.
- where.exe pnpm menunjukkan dua peluncur di direktori yang sama, %APPDATA%\npm\pnpm dan pnpm.cmd. Versi 11.25.0 sesuai packageManager.
- Uji memakai Node 24.24.0 dari %TEMP%\gotalk-p0401-a23792b\node_modules\node-win-x64\bin\node.exe di awal PATH proses saja. Instalasi npm pertama gagal UNABLE_TO_VERIFY_LEAF_SIGNATURE. Pengulangan dengan NODE_USE_SYSTEM_CA=1 berhasil tanpa mematikan verifikasi TLS. Perintah npm install --prefix pada direktori sementara memakai --no-save --package-lock=false --ignore-scripts --no-audit --no-fund --fetch-retries=0 node-win-x64@24.24.0.
- Browser Chromium 161.0.8219.4 melalui Playwright. Cache lama dipertahankan.
- [Inventaris awal](logs/awal.txt) memuat hasil git status -sb, git rev-parse HEAD, versi alat, lokasi, daftar dokumen dan hash. Dua nilai True berurutan menunjukkan folder Python dan executable. [Pemeriksaan akhir](logs/akhir.txt) memuat status, hash, pemindaian serta jumlah port aktif.
