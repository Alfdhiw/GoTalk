# Validasi lokal P04-01 • 24 Desember 2026

**Keputusan akhir FAIL** · 19 PASS, 2 FAIL. Kelima tes otomatis lulus pada Node sementara. Node bawaan tidak kompatibel dan format Windows menghentikan pnpm check. Menunggu evaluasi Pemilik Produk.

## Baseline dan cakupan

GoTalk main pada a23792b85411aad97a5b9d23f035a1d70b5b5378, identik dengan baseline. Pemeriksaan mencakup fondasi monorepo, dependensi, build, tes, simulasi HTTP dan kebersihan Git. Dokumen P01-Approval, ADR-001 sampai ADR-009 (P02), P03-Validation-M0 dan P04-01-Repository tersedia di docs. Workspace apps/* dan packages/* memakai satu pnpm-lock.yaml. TypeScript strict dengan NodeNext pada konfigurasi dasar.

Windows 11 x64, Node 26.15.1 bawaan, 24.24.0 selama uji, pnpm 11.25.0. [Rincian lingkungan](P04-01-Environment-Report.md).

## Matriks penerimaan

Bukti berada di [logs](logs/) dan [screenshots](screenshots/).

| ID | Status | Bukti |
|---|---|---|
| LV-01 | PASS | main sesuai SHA baseline, bersih saat mulai (awal.txt) |
| LV-02 | FAIL | Node bawaan 26.15.1 di luar engines. Node uji 24.24.0 sesuai (awal.txt, 1.txt) |
| LV-03 | PASS | 11.25.0 sesuai packageManager (3.txt) |
| LV-04 | PASS | Satu node di PATH awal, dua peluncur pnpm satu lokasi (awal.txt) |
| LV-05 | PASS | Frozen berhasil, hash identik (4.txt, akhir.txt) |
| LV-06 | PASS | Empat proyek, kedua aplikasi menemukan contracts (4–6.txt) |
| LV-07 | PASS | Skema Zod dipakai App.tsx dan app.ts, kedua resolusi menuju src/index.ts (6.txt) |
| LV-08 | PASS | Biome lint exit 0 (7.txt) |
| LV-09 | FAIL | 23 berkas CRLF, format dan check exit 1 (8.txt, 13.txt, eol.txt) |
| LV-10 | PASS | TypeScript strict root dan workspace berhasil (9.txt) |
| LV-11 | PASS | Vite dan tsc selesai, contracts ekspor TS tanpa skrip build (12.txt) |
| LV-12 | PASS | 2/2 unit (10.txt) |
| LV-13 | PASS | 2/2 integrasi (11.txt) |
| LV-14 | PASS | 1/1 setelah instalasi Chromium (14–16.txt) |
| LV-15 | PASS | HTTP 200, Belum diperiksa (awal.png) |
| LV-16 | PASS | HTTP 200, status ok mode mock (health.png) |
| LV-17 | PASS | POST 200, dua ID cocok dan simulasi siap (runtime.json, koneksi.png) |
| LV-18 | PASS | 0 pageerror, console error, requestfailed atau rejection (runtime.json) |
| LV-19 | PASS | Fastify mock lokal, HTTP dan WebSocket lokal (runtime.json, akhir.txt) |
| LV-20 | PASS | Tidak ada kecocokan pola kredensial, env atau artefak terlacak (akhir.txt) |
| LV-21 | PASS | git diff HEAD exit 0, hanya reports/ baru (akhir.txt) |

## Perintah pengujian

Durasi proses mencakup startup. Untuk pnpm dev kode menunjukkan hasil pemeriksaan Playwright, server dihentikan setelah pengujian.

| Perintah | Exit | ms | Bukti |
|---|---:|---:|---|
| node -v | 0 | 228 | [log](logs/1.txt) |
| npm -v | 0 | 3449 | [log](logs/2.txt) |
| pnpm -v | 0 | 1689 | [log](logs/3.txt) |
| pnpm install --frozen-lockfile | 0 | 1786 | [log](logs/4.txt) |
| pnpm -r list --depth 0 | 0 | 2378 | [log](logs/5.txt) |
| pnpm --filter @gotalk/web --filter @gotalk/server exec node -p "require.resolve('@gotalk/contracts')" | 0 | 2637 | [log](logs/6.txt) |
| pnpm lint | 0 | 4549 | [log](logs/7.txt) |
| pnpm exec biome format . | 1 | 1468 | [log](logs/8.txt) |
| pnpm typecheck | 0 | 22259 | [log](logs/9.txt) |
| pnpm test | 0 | 20811 | [log](logs/10.txt) |
| pnpm test:integration | 0 | 5181 | [log](logs/11.txt) |
| pnpm build | 0 | 9574 | [log](logs/12.txt) |
| pnpm check | 1 | 3177 | [log](logs/13.txt) |
| pnpm test:e2e | 1 | 16211 | [log](logs/14.txt) |
| pnpm exec playwright install chromium --only-shell | 0 | 66343 | [log](logs/15.txt) |
| pnpm test:e2e | 0 | 25397 | [log](logs/16.txt) |
| pnpm exec biome format --line-ending=crlf . | 0 | 6991 | [log](logs/crlf.txt) |
| pnpm dev + Playwright (awal) | 1 | 9486 | [log](logs/runtime-1.json) |
| pnpm dev + Playwright (ulang) | 0 | 8926 | [log](logs/runtime.json) |

## Tes otomatis

| Jenis | Suite (berkas) | Kasus | Lulus | Gagal | Dilewati | Detik runner |
|---|---:|---:|---:|---:|---:|---:|
| Unit | 2 | 2 | 2 | 0 | 0 | 11.25 |
| Integrasi | 1 | 2 | 2 | 0 | 0 | 1.42 |
| E2E | 1 | 1 | 1 | 0 | 0 | 22.9 |
| Total akhir | 4 | 5 | 5 | 0 | 0 | 35,57 |

Sesuai baseline 2/2/1. Percobaan pertama E2E gagal satu kasus saat peluncuran Chromium. Hasil akhir menghitung kasus unik setelah pengulangan. [Data JSON](P04-01-Test-Results.json).

## Runtime dan browser

[Halaman awal](screenshots/awal.png) di http://127.0.0.1:5173 merespons 200. [Health](screenshots/health.png) di http://127.0.0.1:3000/api/health mengembalikan versi 1, ok, mock. Klik Periksa koneksi memicu GET health dan POST /api/mock/status melalui proxy Vite. Keduanya 200, commandId dan sessionId cocok. [Hasil](screenshots/koneksi.png) menampilkan “Server terhubung · Simulasi siap”. Tidak teramati galat JS, promise ditolak tanpa penanganan atau kegagalan jaringan. Proses pnpm dev beserta turunannya dihentikan dan kedua port kembali bebas.

## Keamanan, perubahan dan batasan

git grep pada berkas terlacak tidak menemukan pola kunci privat, token GitHub, AWS, sk- atau penetapan rahasia panjang yang diperiksa. Tidak ditemukan referensi penyedia AI atau API key pada apps dan packages. Frontend memakai URL relatif, backend lokal menyimulasikan respons. Permintaan HTTP browser di luar 127.0.0.1 diblokir dan tidak teramati. Pemeriksaan terbatas pada kode dan alur ini, tanpa audit menyeluruh atau pemantauan jaringan seluruh OS.

Hash SHA-256 lockfile tetap 70D38E1EB1A4D124667A96F7CBC74CF41C14C0EA92182BBDF77FB91CE1D30013. Tidak ada perubahan terlacak. Laporan dan gambar baru di reports/P04-01-Local-Validation, logs diabaikan Git. apps/web/dist, apps/server/dist, test-results dan cache node_modules diabaikan. Runtime sementara dan cache Playwright berada di luar repo. .venv dipertahankan. Tidak ada commit, push, pengujian 200 skenario M0 atau pekerjaan P04-02.

## Temuan dan rekomendasi

Prioritaskan penyelarasan Node dan akhir baris, lalu ulangi pnpm check dan E2E. [Penyebab, peringatan dan tindakan yang disarankan](P04-01-Issues-and-Recommendations.md).
