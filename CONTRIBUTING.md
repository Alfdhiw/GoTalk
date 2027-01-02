# Berkontribusi pada GoTalk

GoTalk dikembangkan oleh satu pengembang dengan dukungan AI. Project Owner memutuskan arah produk dan perubahan utama. ChatGPT membantu perencanaan dan evaluasi teknis. Codex mengimplementasikan dan menguji sesuai mandat [AGENTS.md](AGENTS.md). Kontributor manusia mengikuti standar yang sama. Repositori publik ini belum memiliki lisensi. Penerimaan kontribusi eksternal secara umum menunggu keputusan lisensi dan kebijakan pemilik.

## Sebelum mulai

1. Baca [README](README.md) dan [indeks keputusan](docs/INDEX.md). Tuliskan tujuan, batas perubahan, kriteria penerimaan, risiko dan mode dalam setiap permintaan implementasi.
2. Cocokkan Node.js 26.15.1 dan pnpm 11.25.0. Gunakan `pnpm install --frozen-lockfile`. Ikuti [kebijakan teknologi](docs/engineering/Technology-Lifecycle-Policy.md) sebelum mengubah dependensi.
3. Gunakan GitHub Flow dengan satu branch singkat per tujuan dari main terbaru. Periksa `git status -sb`, `git fetch origin` dan `git rev-parse origin/main`. Bila bersih dan SHA sesuai, jalankan `git switch main`, `git pull --ff-only origin main`, lalu `git switch -c docs/p04-05-contributing` untuk contoh branch baru.

## Risiko dan izin

Pilih dampak tertinggi. R1 untuk typo, R2 untuk UI, tooling atau tata kelola, R3 untuk autentikasi, data pribadi atau integrasi AI, R4 untuk operasi produksi destruktif. Siapkan pemulihan untuk R3 dan R4. Perubahan kewenangan perlu dinilai meski hanya mengubah dokumentasi.

| Mode | Batas kerja |
|---|---|
| A | Review lokal, implementasi, tes, laporan lokal dan draf. Tanpa publikasi. |
| B | Tambahkan commit dan push branch kerja serta PR untuk review sesuai mandat. Dilarang merge, auto-merge dan deployment. |
| C | Integrasi ke main dan verifikasi sesudahnya hanya dengan izin eksplisit, kriteria terpenuhi dan proteksi dipatuhi. |

Gunakan B bila publikasi branch diizinkan tanpa merge. Izin berlaku per tugas. Deployment, biaya API dan tindakan destruktif memerlukan mandat tersendiri. Lihat [alur operasional](docs/engineering/Contribution-Workflow.md) dan [kewenangan Codex](docs/engineering/Codex-Workflow.md).

## Dari perubahan ke review

- Namai branch dengan `<type>/<task-id>-<short-description>` dalam lowercase kebab-case, misalnya `fix/m0-audio-permission`. Sertakan ID bila tersedia. Jangan sertakan rahasia.
- Periksa diff aktual termasuk hasil AI. Gunakan mock dan data sintetis. Jangan masukkan kredensial, transkrip atau data kandidat ke prompt yang tidak sesuai, log atau PR. AI tidak memberikan persetujuan pemilik.
- Jalankan `pnpm check` untuk kode dan `pnpm test:e2e` terpisah untuk alur pengguna. Perbarui indeks dan register sesuai [kebijakan dokumentasi](docs/engineering/Documentation-Policy.md). Sebelum staging jalankan `node scripts/validate-docs.mjs --strict --include-untracked`.
- Stage per path, misalnya `git add -- CONTRIBUTING.md`. Baca `git diff --cached`, jalankan `git diff --cached --check` dan `node scripts/validate-docs.mjs --strict`. Verifikasi snapshot untuk publikasi.
- Gunakan Conventional Commits dalam bahasa Inggris, misalnya `docs(governance): explain review permissions`. Periksa commit dan remote sebelum push yang diizinkan.
- Cari PR aktif sebelum memakai [template PR](.github/pull_request_template.md). Laporkan hasil aktual sesuai [kebijakan pelaporan](docs/engineering/Reporting-Policy.md). Reviewer memeriksa scope, risiko, keamanan dan bukti. Tahan integrasi bila tes wajib gagal.

## Definition of Done

Pastikan kriteria terpenuhi, tes relevan lulus, diff bersih dari perubahan asing dan rahasia, dokumentasi serta bukti tersedia, dan risiko tersisa dicatat. Verifikasi setiap tahap publikasi yang diizinkan. Squash Merge menjadi standar PR rutin setelah izin integrasi. Jika terjadi regresi, identifikasi commit, tinjau dampak data, usulkan revert melalui PR dan uji ulang. Pemilik menentukan penerimaan akhir dan mandat berikutnya.


Untuk [konfigurasi lingkungan](docs/engineering/Environment-Configuration.md), ikuti [aturan kredensial](docs/engineering/Credential-Management.md). Jalankan `node scripts/validate-environment.mjs --include-untracked` sebelum staging dan `node scripts/validate-environment.mjs --staged` setelahnya. Tahan publikasi bila ada dugaan kebocoran.


Ikuti [panduan CI](docs/engineering/Continuous-Integration.md). Pertahankan pemeriksaan lokal, cocokkan head PR dan SHA checkout, serta periksa ketiga job wajib dan ci-gate pada run terbaru. Keberhasilan CI tidak memberikan izin merge.
