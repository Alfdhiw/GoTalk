# Lingkungan Windows

Windows 11 Home Single Language 10.0.26300 x64. [Sebelum](logs/pre.txt) dan [terminal PowerShell baru](logs/fresh.txt) menunjukkan node.exe dan npm dari Program Files/nodejs serta kedua peluncur pnpm di AppData/Roaming/npm. Node 26.15.1, npm 11.21.3, pnpm 11.25.0 dan Git 2.56.0.windows.1. Tidak ditemukan fnm, nvm, mise atau Volta di PATH. Tidak ada aktivasi khusus pada terminal baru. .venv tersedia dan tidak aktif.

A memakai node.exe 24.24.0 sementara dari validasi sebelumnya di awal PATH proses. B memakai PATH asli. Unduhan pengujian menggunakan NODE_USE_SYSTEM_CA=1 dengan validasi TLS tetap aktif. Tidak ada perubahan pengguna atau sistem. Playwright 1.66.1 menemukan headless shell 1260 dalam cache. Chromium 161.0.8219.4 lulus. Bila belum tersedia, jalankan pnpm exec playwright install chromium --only-shell. Tidak perlu menghapus 1228.

Saat port 3000 dan 5173 bebas, jalankan pnpm install --frozen-lockfile, pnpm check lalu pnpm test:e2e. Untuk pemeriksaan interaktif jalankan pnpm dev dan hentikan dengan Ctrl+C. Pada uji ini Playwright mengelola dev server. Smoke tambahan menutup kedua server dan browser melalui API. [Pemeriksaan akhir](logs/audit.txt).
