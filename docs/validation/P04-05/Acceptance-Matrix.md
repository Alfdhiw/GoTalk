# P04-05 — Matriks penerimaan

[Ringkasan](Summary.md) · C = [panduan](../../../CONTRIBUTING.md), W = [alur](../../engineering/Contribution-Workflow.md), P = [template](../../../.github/pull_request_template.md). Nomor akhir CT-T24 menguji biaya AI dan CT-T25 menguji dependensi.

| ID | Persyaratan | Metode | Harapan | Hasil aktual | Bukti | Status | Batasan |
|---|---|---|---|---|---|---|---|
| CT-T01 | CONTRIBUTING.md tersedia di root repository. | Tinjau isi dan acuan | Sesuai keputusan | Berkas root ditemukan | C · Berkontribusi pada GoTalk | PASS | Tinjauan statis |
| CT-T02 | README mengarah ke panduan kontribusi. | Tinjau isi dan acuan | Sesuai keputusan | Tautan relatif tepat | README · CONTRIBUTING.md | PASS | Tinjauan statis |
| CT-T03 | CONTRIBUTING.md dan AGENTS.md konsisten. | Tinjau isi dan acuan | Sesuai keputusan | Batas Mode B selaras | AGENTS · Mode B | PASS | Tinjauan statis |
| CT-T04 | Contributor model terdokumentasi. | Tinjau isi dan acuan | Sesuai keputusan | Pengembang solo dengan dukungan AI | C · satu pengembang | PASS | Tinjauan statis |
| CT-T05 | Kewenangan Project Owner, Codex dan reviewer jelas. | Tinjau isi dan acuan | Sesuai keputusan | Keputusan akhir pada pemilik | W · Project Owner | PASS | Tinjauan statis |
| CT-T06 | GitHub Flow terdokumentasi. | Tinjau isi dan acuan | Sesuai keputusan | Branch pendek dari main | W · GitHub Flow | PASS | Tinjauan statis |
| CT-T07 | Aturan branch naming tersedia. | Tinjau isi dan acuan | Sesuai keputusan | Prefix dan ID tugas dijelaskan | W · kebab-case | PASS | Tinjauan statis |
| CT-T08 | Contoh branch mengikuti aturan. | Tinjau isi dan acuan | Sesuai keputusan | Contoh valid | W · fix/m0-audio-permission | PASS | Tinjauan statis |
| CT-T09 | Conventional Commits terdokumentasi. | Tinjau isi dan acuan | Sesuai keputusan | Format imperatif bahasa Inggris | W · Conventional Commits | PASS | Tinjauan statis |
| CT-T10 | Contoh commit valid dan konsisten. | Tinjau isi dan acuan | Sesuai keputusan | Contoh benar dan salah dibedakan | W · fix(web): handle denied microphone access | PASS | Tinjauan statis |
| CT-T11 | Pull request workflow tersedia. | Tinjau isi dan acuan | Sesuai keputusan | Draft dan PR aktif dibahas | W · PR adalah jalur standar | PASS | Tinjauan statis |
| CT-T12 | Template PR tersedia pada lokasi yang tepat. | Tinjau isi dan acuan | Sesuai keputusan | Satu template, checklist kosong | P · Definition of Done | PASS | Tinjauan statis |
| CT-T13 | Template PR dapat digunakan otomatis pada GitHub setelah integrasi ke default branch. | Observasi pemilik | Formulir terisi otomatis | Terisi otomatis pada 31 Desember 2026 | PR #3 | PASS | Pramerge BLOCKED, belum ada di main |
| CT-T14 | Persyaratan review sesuai kondisi solo developer. | Tinjau isi dan acuan | Sesuai keputusan | Review mandiri dan aturan GitHub | W · review mandiri | PASS | Tinjauan statis |
| CT-T15 | Empat tingkat risiko terdokumentasi. | Tinjau isi dan acuan | Sesuai keputusan | R1–R4 menurut dampak tertinggi | W · R4 Critical | PASS | Tinjauan statis |
| CT-T16 | Matriks pengujian berbasis risiko tersedia. | Tinjau isi dan acuan | Sesuai keputusan | Matriks mencakup 11 kasus | W · matriks pengujian | PASS | Tinjauan statis |
| CT-T17 | pnpm check terdokumentasi secara akurat. | Tinjau isi dan acuan | Sesuai keputusan | Enam tahap cocok dengan manifest | W · pemeriksaan format | PASS | Tinjauan statis |
| CT-T18 | E2E terpisah terdokumentasi. | Tinjau isi dan acuan | Sesuai keputusan | E2E terpisah | W · pnpm test:e2e | PASS | Tinjauan statis |
| CT-T19 | Documentation validator terintegrasi. | Tinjau isi dan acuan | Sesuai keputusan | Perintah sebelum dan sesudah staging | W · validate-docs.mjs | PASS | Tinjauan statis |
| CT-T20 | Mode --include-untracked terdokumentasi. | Tinjau isi dan acuan | Sesuai keputusan | Dokumen baru tercakup | W · --include-untracked | PASS | Tinjauan statis |
| CT-T21 | Selective staging diwajibkan. | Tinjau isi dan acuan | Sesuai keputusan | Path eksplisit | W · git add -- | PASS | Tinjauan statis |
| CT-T22 | Pemeriksaan staged diff terdokumentasi. | Tinjau isi dan acuan | Sesuai keputusan | Diff dan whitespace diperiksa | W · git diff --cached | PASS | Tinjauan statis |
| CT-T23 | Aturan credential dan privasi tersedia. | Tinjau isi dan acuan | Sesuai keputusan | Data kandidat dan rahasia dilindungi | W · kredensial | PASS | Tinjauan statis |
| CT-T24 | Pengendalian biaya layanan AI tersedia. | Tinjau isi dan acuan | Sesuai keputusan | Mock, izin dan batas biaya | W · batas biaya | PASS | Tinjauan statis |
| CT-T25 | Kebijakan dependency konsisten. | Tinjau isi dan acuan | Sesuai keputusan | Izin, frozen install dan regresi | W · Upgrade major | PASS | Tinjauan statis |
| CT-T26 | Metode merge terdokumentasi. | Tinjau isi dan acuan | Sesuai keputusan | Squash default, tiga alternatif | W · Squash Merge | PASS | Tinjauan statis |
| CT-T27 | Aturan branch protection tidak dilanggar. | Tinjau isi dan acuan | Sesuai keputusan | Tidak mengubah pengaturan | W · branch protection | PASS | Tinjauan statis |
| CT-T28 | Prosedur verifikasi setelah merge tersedia. | Tinjau isi dan acuan | Sesuai keputusan | SHA dan tree dibedakan | W · origin/main^{tree} | PASS | Tinjauan statis |
| CT-T29 | Prosedur rollback tersedia. | Tinjau isi dan acuan | Sesuai keputusan | Revert dan restore terpisah | W · git revert | PASS | Tinjauan statis |
| CT-T30 | Penanganan kegagalan dan blocker tersedia. | Tinjau isi dan acuan | Sesuai keputusan | Hentikan publikasi, lanjutkan bagian aman | W · terhambat | PASS | Tinjauan statis |
| CT-T31 | Tiga mode otorisasi terdokumentasi. | Tinjau isi dan acuan | Sesuai keputusan | A lokal, B review, C integrasi berizin | W · Full Delivery | PASS | Tinjauan statis |
| CT-T32 | Definition of Done lengkap. | Tinjau isi dan acuan | Sesuai keputusan | Checklist dan serah terima | W · Definition of Done | PASS | Tinjauan statis |
| CT-T33 | Seluruh tautan internal valid. | Eksekusi Node | Tanpa selisih | Tidak ada tautan internal rusak | Tautan dan anchor | PASS | Lingkungan lokal |
| CT-T34 | Registry dokumentasi konsisten. | Eksekusi Node | Tanpa selisih | 67 entri unik dan terjangkau | Register JSON | PASS | Lingkungan lokal |
| CT-T35 | Validator dokumentasi strict mode PASS. | Eksekusi Node | Tanpa selisih | Kedua mode lulus | Mode ketat | PASS | Lingkungan lokal |
| CT-T36 | Automated validator tests tetap PASS. | Eksekusi Node | Tanpa selisih | 50 dari 50 tes lulus | Node test runner | PASS | Lingkungan lokal |
| CT-T37 | Tidak ada laporan privat yang dipublikasikan. | Periksa inventaris | Tanpa selisih | Tidak ada laporan privat di tree | Daftar path Git | PASS | Lingkungan lokal |
| CT-T38 | Tidak ada perubahan aplikasi dan dependency. | Periksa inventaris | Tanpa selisih | Kode dan lockfile tetap | Diff baseline dan SHA-256 | PASS | Lingkungan lokal |
| CT-T39 | Clean checkout dan regression testing berhasil. | Regresi mock | Tanpa selisih | Instalasi terkunci, check dan E2E lulus | Snapshot Git dan pnpm | PASS | Lingkungan lokal |
| CT-T40 | Summary publik dan acceptance matrix tersedia. | Periksa inventaris | Tanpa selisih | Dua laporan terdaftar | Indeks validasi | PASS | Lingkungan lokal |


## Hasil pascamerge P04-05

Pada 31 Desember 2026 pemilik mengonfirmasi bahwa template terisi otomatis sebelum pengisian manual. Observasi pemilik dicatat dalam [PR #3](https://github.com/Alfdhiw/GoTalk/pull/3). CT-T13 PASS pascamerge membawa hasil P04-05 dari 39 PASS dan 1 BLOCKED menjadi 40/40 PASS. EC-T13 menguji duplikasi variabel secara terpisah.
