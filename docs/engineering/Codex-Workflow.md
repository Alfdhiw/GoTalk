# Alur kerja Codex untuk GoTalk

Gunakan [instruksi utama](../../AGENTS.md) untuk mengubah fondasi web secara terukur. [Arsitektur sistem](../architecture/System-Architecture.md) menjelaskan target M0. Periksa implementasi sebelum menyebut target sebagai fitur aktif.

## Penerimaan tugas dan pemeriksaan awal

1. Ringkas tujuan, batas file, larangan, izin publikasi, hasil yang diminta dan kriteria penerimaan. Periksa instruksi yang berlaku dari root sampai direktori target.
2. Periksa `git status -sb`, `git rev-parse HEAD`, `git diff`, `git diff --cached`, remote tanpa rahasia dan versi alat. Bandingkan dengan baseline. Pisahkan perubahan pengguna sebelum menyentuh berkas.
3. Ikuti [urutan acuan](../../AGENTS.md#3-urutan-acuan). Cocokkan [visi](../product/Product-Vision.md), ADR, PRD dan hasil eksekusi. Catat konflik dan pertahankan keputusan lama sebagai riwayat. Tunda bagian yang bergantung pada keputusan yang belum jelas.

## Kewenangan

| Kategori | Tindakan | Respons |
|---|---|---|
| Otomatis dalam mandat | Membaca kode dan dokumentasi, inspeksi Git, lint, build, tes, perbaikan terkait, uji ulang, laporan lokal dan draf publik | Kerjakan tanpa meminta izin ulang |
| Perlu otorisasi | Dependensi baru, perubahan arsitektur atau produk, API berbayar, runtime global, akun, sistem, penghapusan data pengguna, deployment, commit dan push | Periksa izin spesifik tugas. Gabungkan pertanyaan yang belum terjawab |
| Dilarang secara default | Force push, Git destruktif tanpa persetujuan khusus, menghapus perubahan pengguna, membuka rahasia, mematikan TLS, menyamarkan kegagalan, memalsukan hasil, menerbitkan laporan mentah tanpa peninjauan | Jangan jalankan. Lindungi data dan jelaskan alternatif aman |

## Implementasi

Ubah bagian terkecil yang memenuhi kriteria. Pisahkan UI, domain dan adapter. Gunakan kontrak bersama, validasi Zod di batas API, TypeScript strict, Biome dan aturan akhir baris proyek. Pertahankan nama konsisten, tangani kegagalan tanpa membocorkan payload. Jangan menggabungkan refactor lain atau milestone baru.

## Perubahan teknologi

Ikuti [kebijakan siklus hidup](Technology-Lifecycle-Policy.md) dan [contoh validasi runtime](P04-01A-Runtime-Compatibility.md). Gunakan pin proyek dan instalasi terkunci. Bandingkan kebutuhan dengan alternatif tanpa paket baru. Catat risiko keamanan, lisensi, ukuran, API dan kompatibilitas. Jangan melakukan upgrade mayor otomatis.

Uji versi yang diusulkan secara terisolasi dengan baseline pembanding. Setelah disetujui, selaraskan pin dan dokumentasi, periksa diff lockfile serta paket transitif, lalu uji ulang. Dokumentasikan versi lama dan baru, bukti, pemicu rollback dan langkah pemulihan manifest, pin dan lockfile sebagai satu set. Verifikasi pemulihan dengan instalasi terkunci dan regresi.

## Keamanan, privasi dan AI

Ikuti [ADR privasi](../architecture/ADR-005-Security-Privacy.md) dan [izin audio](../modules/PRD-Audio-Capture.md). Gunakan data sintetis. Uji izin diterima, dilewati, ditolak dan dicabut sesuai fitur. Periksa jalur tanpa autentikasi serta akses lintas akun bila relevan. Redaksi diagnostik sejak sumber.

Pakai mock. Sebelum uji berbayar melalui backend, pastikan penyedia, data, biaya maksimum dan kondisi berhenti disetujui. Batasi timeout dan retry, hentikan saat batas tercapai. Catat durasi STT dan jumlah token saja untuk metrik penggunaan. Nilai akurasi bahasa, latensi, privasi dan biaya sebelum mengganti penyedia.

## Strategi uji dan kegagalan

| Dampak | Bukti minimum yang relevan |
|---|---|
| Dokumen | Isi, tautan sesuai kapitalisasi Git, anchor, tabel, contoh perintah dan render bila diperlukan |
| Kode dan kontrak | Lint, format tanpa penulisan, tipe, unit, integrasi dan build lewat `pnpm check` |
| Alur browser | Hentikan server uji sendiri sebelum `pnpm test:e2e`. Periksa respons dan konsol |
| Runtime dan dependensi | Checkout terisolasi, `pnpm install --frozen-lockfile`, regresi dan perbandingan hash |
| Privasi dan pelaporan | Periksa data uji, staging dan isi publik termasuk gambar serta metadata |

Simpan perintah, exit code, durasi, hasil aktual dan batasan. Pertahankan bukti FAIL saat memperbaiki penyebab dalam cakupan. Jalankan ulang tes terdampak tanpa melemahkan pemeriksaan. Untuk BLOCKED, catat prasyarat yang hilang, lanjutkan bagian independen dan tandai yang belum dicoba NOT TESTED. Pisahkan bukti aktual dari simulasi. Tutup hanya browser dan proses milik tugas.

## Git, pelaporan dan serah terima

1. Terapkan [kebijakan pelaporan](Reporting-Policy.md). Periksa daftar berkas, privasi dan `git diff --check`. Jika staging pengguna bercampur, jangan ubah indeksnya. Gunakan snapshot terpisah.
2. Bila diizinkan, gunakan `git add -- <path>` untuk setiap target. Jangan gunakan `git add .` atau `git add -A` sebagai prosedur standar. Periksa `git diff --cached --name-status`, `git diff --cached --check` dan seluruh diff staged. Hentikan publikasi bila ada data sensitif.
3. Dengan izin commit, gunakan Conventional Commits yang menjelaskan perubahan. Verifikasi parent dan daftar berkas. Dengan izin push, periksa tujuan, `git fetch origin` dan SHA branch tujuan. Bila remote bergerak, tinjau perubahan tanpa memaksa push. Hormati hooks dan persyaratan PR.
4. Setelah push, fetch lagi, cocokkan HEAD, branch remote dan `git ls-remote`. Tinjau tampilan GitHub bila diperlukan. Jangan mengklaim publikasi hanya dari commit lokal.
5. Pekerjaan teknis siap ditinjau bila diff sesuai mandat, setiap kriteria memiliki status dengan bukti, proses uji ditutup dan status Git akhir dicatat. Serahkan dampak, keterbatasan, cara pemulihan, lokasi bukti dan keputusan tersisa. Bedakan penerimaan pemilik dari hasil teknis.
