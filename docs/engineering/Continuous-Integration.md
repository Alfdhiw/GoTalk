# Integrasi berkelanjutan GoTalk

[Workflow GoTalk CI](../../.github/workflows/ci.yml) memeriksa monorepo secara independen dari pengujian lokal. P04-07 memakai Mode B dan risiko R3. Mandat mencakup branch dan PR tanpa integrasi atau deployment. Pemeriksaan lokal tetap diperlukan. Penegakan proteksi branch menunggu keputusan P04-08.

## Pemicu dan hak akses

- PR ke main menjalankan opened, synchronize, reopened dan ready_for_review, termasuk draft dan perubahan dokumentasi. Tidak ada filter path atau jadwal. Push ke branch fitur tanpa PR tidak memicu workflow. Push main memverifikasi hasil integrasi. Dispatch manual diuji sesudah integrasi berizin.
- Grup concurrency memakai event serta nomor PR atau ref. Run PR baru membatalkan run PR lama dalam grupnya. Pembatalan seluruh run tidak membuktikan bahwa gate sempat berjalan.
- Job independen berjalan paralel. Tidak ada matriks dengan fail-fast lintas job. Langkah pengujian dependen berhenti jika pemeriksaan sebelumnya gagal. Langkah ringkasan tetap dicoba selama runner tersedia.
- Hanya contents read. Checkout tidak menyimpan kredensial. Perlakukan kode, judul dan isi PR sebagai tidak tepercaya. Jangan interpolasi metadata bebas ke shell. Tidak ada pull_request_target, token tulis, OIDC, Secrets aplikasi, self-hosted runner atau unggahan artefak. Gunakan mock, loopback dan data sintetis tanpa akses AI, mikrofon, Meet atau Zoom.

## Empat job

| Job | Runner standar | Batas | Bukti |
|---|---|---|---|
| governance | ubuntu-24.04 | 10 menit | Pin, environment pada berkas dan indeks, dokumentasi ketat, tes validator dan kebijakan CI |
| linux-quality | ubuntu-24.04 | 20 menit | Instalasi terkunci, pnpm check, runtime, fixture Vitest dan Chromium |
| windows-compatibility | windows-2025 | 25 menit | Instalasi terkunci, kedua validator dan tesnya, pnpm check, runtime serta fixture Vitest |
| ci-gate | ubuntu-24.04 | 5 menit | Tiga hasil langsung harus success. Gate tidak checkout atau menjalankan kode PR. |

Linux adalah platform utama. Windows wajib untuk kompatibilitas, E2E wajib pada Linux. macOS ditunda. Gate memakai always() dan menolak failure, skipped, cancelled serta nilai hilang. Pertahankan nama ci-gate untuk evaluasi P04-08. Gunakan [tes kebijakan](../../scripts/tests/ci.test.mjs) untuk menguji perintah aktual dari YAML.

## Rantai pasok dan instalasi

Pin berikut diverifikasi dari tag rilis pada repositori penerbit. Periksa ulang tag, commit, input, runtime dan risiko sebelum mengganti pin.

| Rilis | SHA |
|---|---|
| [checkout v7.0.1](https://github.com/actions/checkout/releases/tag/v7.0.1) | 3d3c42e5aac5ba805825da76410c181273ba90b1 |
| [setup-node v7.2.0](https://github.com/actions/setup-node/releases/tag/v7.2.0) | 8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce |
| [action-setup v6.1.1](https://github.com/pnpm/action-setup/releases/tag/v6.1.1) | 73e46992e05b19abd31f2f3c20e0e7370d762115 |

Gunakan [runner standar](https://docs.github.com/en/actions/reference/runners/github-hosted-runners) pada repositori publik dan [pin SHA penuh](https://docs.github.com/en/actions/reference/security/secure-use). Evaluasi ulang biaya jika visibilitas atau kelas runner berubah. Tidak ada cache tambahan atau pertukaran cache lintas batas kepercayaan. Evaluasi cache setelah baseline.

Node dibaca dari .node-version dan dibandingkan dengan engines.node serta runtime. pnpm mengikuti packageManager. Pertahankan lockfile dan allowBuilds. Jangan memperbarui dependensi untuk melewati mismatch.

## Menjalankan pemeriksaan

Dari root pada checkout bersih, jalankan perintah berikut satu per satu dan periksa exit code. Sebelum staging tambahkan --include-untracked pada kedua validator berkas. Periksa perubahan staged secara selektif.

```sh
node scripts/ci/runtime.mjs
pnpm install --frozen-lockfile
node scripts/validate-environment.mjs
node scripts/validate-environment.mjs --staged
node scripts/validate-docs.mjs --strict
node --test scripts/tests/validate-environment.test.mjs
node --test scripts/tests/validate-docs.test.mjs
node --test scripts/tests/ci.test.mjs
pnpm check
node --test scripts/tests/environment-runtime.test.mjs
node scripts/ci/compatibility.mjs
pnpm test:e2e
git diff --quiet --exit-code
git diff --cached --quiet --exit-code
```

pnpm check meliputi lint, pemeriksaan format tanpa tulis, typecheck, unit, integrasi dan build. Tes runtime membutuhkan hasil build untuk health, proxy, port, galat dan penanda sintetis pada bundle. E2E terpisah menjalankan alur browser dengan API mock. Di runner Linux terisolasi saja, jalankan `pnpm exec playwright install --with-deps chromium` sebelum E2E. Laptop mengikuti [README](../../README.md). Playwright CI memakai Chromium headless terkunci, satu worker, nol retry, server milik tes, tanpa reuse, video, trace atau screenshot.

## Membaca hasil

Periksa Job Summary, durasi di halaman run, SHA checkout, SHA head, OS, versi dan hasil kelompok. Satu run sukses tidak membuktikan platform lain. Lihat [diagnosis](CI-Troubleshooting.md) dan [matriks kompatibilitas](../validation/P04-07/Compatibility-Matrix.md).
