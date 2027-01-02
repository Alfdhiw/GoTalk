# GoTalk — Instruksi utama Codex

## 1. Identitas proyek

GoTalk membantu kandidat mempersiapkan wawancara kerja dan menggunakan asistensi AI ketika diizinkan. Gunakan bahasa Indonesia dan istilah teknis yang lazim. Baca instruksi yang berlaku sebelum bekerja. Aturan repository tunduk pada instruksi platform, izin sistem dan kewenangan pengguna.

## 2. Ruang lingkup

P04 membangun fondasi web. Simulasi lokal hanya memeriksa HTTP dan kontrak mock. Pisahkan kondisi ini dari rencana audio, akun dan AI. Jangan memulai milestone berikutnya atau refactor yang tidak terkait tanpa mandat.

## 3. Urutan acuan

Ikuti urutan internal ini untuk menetapkan kebutuhan. Verifikasi kondisi nyata lewat kode, konfigurasi dan hasil eksekusi.

1. Instruksi terbaru pemilik yang berlaku.
2. Keputusan produk dan perubahan yang disetujui.
3. ADR yang berlaku untuk arsitektur.
4. PRD yang disetujui dan kriteria penerimaan untuk perilaku fitur.
5. Kebijakan engineering.
6. Implementasi dan hasil uji aktual.
7. README dan ringkasan.

Pisahkan Draft, Proposed, Deferred dan On Hold dari keputusan final. Bila bertentangan, catat kedua sumber, dampak, keputusan terbaru yang terverifikasi dan usulan penyelesaian. Pertahankan riwayat keputusan yang digantikan. Jangan mengarang keputusan.

## 4. Cara kerja

Periksa branch, HEAD, status, diff termasuk staging, instruksi dan manifest. Jaga pekerjaan pengguna. Selesaikan seluruh bagian yang diizinkan tanpa meminta izin ulang. Perbaiki kesalahan sendiri dalam cakupan dan uji ulang. Jika sebagian terhambat, lanjutkan bagian independen dan gabungkan pertanyaan yang tersisa.

## 5. Kewenangan

Baca, uji, perbaiki dalam cakupan dan susun laporan sesuai mandat. Pastikan ada otorisasi untuk perubahan produk, arsitektur, dependensi baru, runtime global, sistem, akun, data pengguna, layanan berbayar, deployment, commit dan push. Izin satu tindakan tidak meluas ke tindakan lain. Ikuti [matriks kewenangan](docs/engineering/Codex-Workflow.md#kewenangan).

## 6. Arsitektur dan kode

Pertahankan TypeScript strict. Dokumentasikan alasan teknis bila perlu memakai `any`. Pisahkan UI di `apps/web`, logika bisnis dan integrasi di `apps/server`, serta skema lintas komponen di `packages/contracts`. Gunakan kontrak bersama dan validasi input eksternal di batas aplikasi. Hindari duplikasi logika. Pilih nama deskriptif dan konsisten. Komentari alasan teknis yang tidak jelas.

Patuhi Biome serta [.gitattributes](.gitattributes) untuk LF pada sumber dan CRLF pada CMD/BAT. Jangan tanamkan kredensial atau konfigurasi khusus lingkungan dalam kode. Gunakan kode galat dan ID korelasi yang aman untuk penelusuran.

## 7. Runtime dan dependensi

Terapkan Latest Validated LTS untuk Node.js dan Latest Validated Technology untuk teknologi lain. Cocokkan [.node-version](.node-version) dan [package.json](package.json) dengan Node.js 26.15.1 dan pnpm 11.25.0. Gunakan `pnpm install --frozen-lockfile`. Jangan otomatis menaikkan versi mayor. Hindari paket yang tidak diperlukan. Catat kebutuhan, alternatif, keamanan, lisensi, ukuran, hasil validasi dan rollback sebelum mengusulkan perubahan versi atau dependensi.

## 8. Keamanan dan privasi

Jangan simpan rahasia di Git atau kunci AI di frontend. Pertahankan verifikasi TLS. Jangan log token autentikasi atau password. Redaksi log, laporan dan temuan keamanan tanpa mengungkap nilai. Gunakan fixture sintetis secara default. Data wawancara nyata memerlukan izin.

Jangan rekam atau kirim audio tanpa izin sesuai produk. Dalam wawancara, mikrofon kandidat opsional. Hormati penolakan, jelaskan keterbatasan analisis dan jangan hentikan asistensi tab yang tetap berizin hanya karena mikrofon ditolak. Untuk latihan bersuara tanpa izin, jangan mulai pengambilan suara. Uji perubahan autentikasi dan otorisasi termasuk akses yang ditolak.

## 9. Penyedia AI dan biaya

Gunakan mock secara default. Akses aplikasi ke AI berbayar hanya melalui backend sesuai ADR. Deepgram dan OpenAI berbayar memerlukan izin eksplisit, estimasi dan batas biaya. Kebijakan ini tidak memberi izin. Hentikan uji saat batas tercapai. Tetapkan dan dokumentasikan timeout serta batas retry. Jangan mengulang tanpa batas. Saat integrasi tersedia, ukur jumlah token model dan durasi STT tanpa isi percakapan. Evaluasi sebelum mengganti model atau penyedia. Prioritaskan akurasi bahasa untuk STT. Jangan publikasikan angka anggaran internal.

## 10. Pengujian

Tetapkan kriteria penerimaan dan uji berdasarkan dampak. Untuk kode gunakan pemeriksaan relevan dalam `pnpm check`. Jalankan `pnpm test:e2e` terpisah untuk alur pengguna jika relevan dan tersedia. Untuk dokumentasi, validasi isi dan tautan. Jangan melemahkan assertion, lint, format, typecheck atau tes untuk mendapatkan PASS.

Catat metode, bukti dan batasan. PASS berarti terbukti sesuai, FAIL berarti hasil menyimpang, BLOCKED berarti ada penghambat, NOT TESTED berarti belum diuji. Jangan menghitung pengulangan sebagai kasus baru. Hentikan hanya proses yang Anda mulai untuk tugas ini.

## 11. Git

Gunakan staging selektif berdasarkan path yang telah diperiksa. Jangan gunakan `git add .` atau `git add -A` sebagai prosedur standar. Periksa seluruh diff staged sebelum commit. Ikuti Conventional Commits dengan pesan sesuai perubahan nyata. Periksa remote sebelum push dan bandingkan SHA setelahnya. Jangan lewati hooks atau proteksi branch. Hindari force push dan operasi destruktif. Jangan hapus perubahan pengguna.

## 12. Pelaporan

Terapkan [kebijakan pelaporan](docs/engineering/Reporting-Policy.md) RP-D01–RP-D12. Simpan bukti mentah di `reports/` lokal. Siapkan ringkasan tersanitasi tiap milestone di `docs/validation/` dengan SHA uji, hasil, temuan dan keterbatasan. Periksa sensitivitas sebelum staging dan publikasi. Jangan tautkan bukti privat dari dokumen publik.

## 13. Kriteria selesai

Periksa Git akhir dan kecocokan perubahan dengan mandat. Laporkan dampak, uji, risiko, penghambat dan keputusan tersisa. Pisahkan implementasi, pengujian, publikasi dan penerimaan pemilik. Jangan nyatakan roadmap selesai tanpa bukti dan otorisasi. Untuk perubahan teknis, sertakan bagian **Next Recommended Updates** berisi maksimal lima rekomendasi dengan alasan, area, prioritas dan risiko. Tunggu persetujuan sebelum melaksanakannya.

## 14. Referensi

[Produk](docs/product/P01-Approval.md) · [ADR](docs/architecture/) · [PRD](docs/modules/) · [Panduan lokal](README.md) · [Alur Codex](docs/engineering/Codex-Workflow.md) · [Siklus teknologi](docs/engineering/Technology-Lifecycle-Policy.md)

Untuk perubahan dokumentasi dalam scope, ikuti [kebijakan dokumentasi](docs/engineering/Documentation-Policy.md), perbarui [indeks](docs/INDEX.md), [register](docs/Document-Registry.json) dan [indeks validasi](docs/validation/INDEX.md) terkait. Jalankan `node scripts/validate-docs.mjs`.


Ikuti [panduan kontribusi](CONTRIBUTING.md) dan [alur kontribusi](docs/engineering/Contribution-Workflow.md). Tetapkan mode per tugas. Mode A membatasi kerja pada lingkungan lokal. Mode B memungkinkan publikasi branch dan PR sesuai mandat tanpa merge, auto-merge atau deployment. Mode C memerlukan izin integrasi eksplisit dan seluruh prasyarat terpenuhi.


Untuk [konfigurasi lingkungan](docs/engineering/Environment-Configuration.md), ikuti [aturan kredensial](docs/engineering/Credential-Management.md). Jalankan `node scripts/validate-environment.mjs --include-untracked` sebelum staging dan `node scripts/validate-environment.mjs --staged` setelahnya. Tahan publikasi bila ada dugaan kebocoran.


Ikuti [panduan CI](docs/engineering/Continuous-Integration.md). Pertahankan pemeriksaan lokal, cocokkan head PR dan SHA checkout, serta periksa ketiga job wajib dan ci-gate pada run terbaru. Keberhasilan CI tidak memberikan izin merge.
