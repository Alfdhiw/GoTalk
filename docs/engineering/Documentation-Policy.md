# Kebijakan dokumentasi GoTalk

Tujuannya agar pembaca dapat menemukan keputusan yang berlaku, alasan perubahan dan bukti validasi tanpa membuka catatan privat. Mulai di [indeks](../INDEX.md), gunakan [register](../Document-Registry.json) untuk metadata dan [indeks validasi](../validation/INDEX.md) untuk hasil.

## Kewenangan dan konflik

Ikuti [AGENTS](../../AGENTS.md) dan [alur Codex](Codex-Workflow.md). Dahulukan mandat terbaru pemilik yang berlaku, keputusan produk yang disetujui, ADR untuk arsitektur, PRD dan kriteria penerimaan untuk fitur, kebijakan engineering, implementasi dan uji aktual, lalu README serta ringkasan. Dokumen sumber memegang substansi. Register memuat metadata tambahan.

Bila sumber berbeda, catat keduanya beserta revisi Git, dampak dan keputusan terbaru yang terverifikasi. Tandai bagian belum pasti Unverified, tahan keputusan terkait dan ajukan pilihan kepada Project Owner. Pemilik menyetujui produk dan perubahan besar. Codex dapat menyusun dan memvalidasi dalam mandat yang ada. Kebijakan ini tidak menambah izin.

## Cakupan dan identitas

Daftarkan Markdown root dan semua dokumen, diagram, aset serta metadata di docs yang dilacak Git, termasuk register sendiri. Bedakan dokumen utama, pendukung, template, riwayat, bukti validasi, aset dan metadata. Kode aplikasi, alat, konfigurasi mesin dan berkas build berada di luar inventaris karena tidak menjadi sumber dokumentasi. Kecualikan laporan privat, backup, rahasia, dependency, lingkungan virtual, hasil uji mentah dan fixture sementara demi privasi dan reproduksibilitas. Catat pengecualian baru dengan alasan dan persetujuan, jangan abaikan dokumen bermasalah.

Gunakan document_id asli. Jika tidak ada, pilih ID stabil unik seperti ENG-001, TPL-001, VAL-P04-04 atau AM-P04-04. Jangan gunakan ID keputusan, tes atau milestone sebagai pengganti ID dokumen. Judul dan lokasi boleh berubah tanpa mengganti ID. Jangan gunakan ulang ID pensiun. Simpan relasi lama dan baru saat identitas memang perlu dipisah. Pertahankan nomor ADR dan PRD.

## Metadata dan siklus hidup

Gunakan path relatif root dengan slash maju dan kapitalisasi Git. Urutkan menurut path, simpan UTF-8 LF. Tanggal YYYY-MM-DD. Untuk data tidak tersedia gunakan null atau daftar kosong. Pertahankan versi eksplisit lama. Untuk versi rilis gunakan SemVer MAJOR.MINOR.PATCH. Naikkan major untuk keputusan atau scope signifikan, minor untuk tambahan kompatibel dan patch untuk bahasa, format atau tautan. Gunakan riwayat Git bila versi tidak ada.

| documentStatus | Penggunaan |
|---|---|
| Draft | Draf sedang disusun |
| In Review | Diajukan untuk ditinjau |
| Proposed | Usulan keputusan |
| Approved | Ada persetujuan yang terlacak |
| On Hold | Keputusan ditahan |
| Superseded | Sudah diganti, isi supersededBy jika pengganti diketahui |
| Archived | Riwayat tetap dapat diakses |

Salin status asli ke sourceStatus. Draf dipetakan ke Draft dan Disetujui ke Approved bila didukung sumber. Gunakan Unverified sementara bila bukti tidak cukup. Pertahankan Proposed atau On Hold pada keputusan individual walau dokumen induk disetujui. Catat dasar setiap transisi di dokumen sumber atau approvalReferences. implementationStatus merekam pelaksanaan, validationStatus merekam bukti uji. Approval tidak membuktikan keduanya.

## Penelusuran metadata

Gunakan ID historis pada register awal di indeks bila dokumen tidak menyebut ID tetap. GOTALK-P01-README mempertahankan versi 1.0.0 dari register awal. GOTALK-DOC-TEMPLATE memakai ID template, bukan nilai contoh TBD. Diterima pada README dipetakan ke Approved berdasarkan penerimaan P04-02. Dalam peninjauan dipetakan ke In Review. Keputusan infrastruktur ADR-008 dicatat terpisah dalam decisionStatuses. Tidak adanya bukti formal status dokumen tetap Unverified meskipun milestone sudah ditutup.

Hubungkan ID dokumen ke ID dokumen lain. ID keputusan, uji dan milestone tetap berada di sumber dan bukti masing-masing. Gunakan implementationStatus untuk kondisi Implemented, Planned, Proposed atau Deferred. Gunakan validationStatus untuk PASS, FAIL, BLOCKED atau NOT TESTED. Status pada rencana P03 merujuk pengujian M0.

## Alur perubahan

1. Tentukan kebutuhan pembaca dan cari dokumen yang sudah melayani tujuan itu. Gunakan [template](../templates/Document-Template.md) bila sesuai. Tentukan ID, fase, kategori dan otoritas sebelum membuat dokumen.
2. Saat revisi, periksa referensi masuk dan keluar, versi, dampak lintas modul dan kriteria penerimaan. Hubungkan ID terkait di relatedDocuments dan bukti publik di validationReferences. Catat persetujuan aktual sebelum menaikkan status.
3. Bila diganti, hubungkan supersedes dan supersededBy tanpa siklus. Arsipkan tanpa menghapus jejak, pertahankan tautan riwayat. Jangan memindahkan arsip massal.
4. Perbarui register dan indeks di perubahan yang sama. Gunakan tautan relatif langsung dari indeks utama dan tautan ringkasan ke matriks. Perbaiki orphan dengan navigasi yang relevan. Periksa ejaan, casing dan slug bila link putus. Laporkan masalah historis di luar mandat kepada pemilik.
5. Terapkan [kebijakan pelaporan](Reporting-Policy.md) dan [siklus teknologi](Technology-Lifecycle-Policy.md). Jangan masukkan rahasia, nama perangkat, data pribadi, log mentah atau tautan bukti privat. Tinjau perubahan sebelum staging selektif dan periksa kembali diff staged.

## Validasi dan penutupan

Batas register memakai tepat satu pasangan `<!-- GOTALK:REGISTRY:START -->` dan `<!-- GOTALK:REGISTRY:END -->` pada baris tersendiri di indeks utama. Apit hanya tabel kategori dan judul antarbagian. Nama heading boleh berubah. Setiap tabel memakai kolom ID, Dokumen dan Status dokumen. ID, judul, path relatif dan status harus cocok dengan register JSON. Marker hilang, ganda atau terbalik, tabel rusak, kosong, baris tambahan, duplikat atau hilang menggagalkan pemeriksaan. Bila menyediakan tautan navigasi di luar tabel, sertakan pintasan langsung ke Document-Registry.json agar mode ketat lulus.

1. Sebelum staging jalankan `node scripts/validate-docs.mjs --strict --include-untracked`. Opsi ini menambah path baru sesuai cakupan yang tidak diabaikan Git. Laporan privat dan berkas sensitif tetap dikecualikan. Pertahankan dokumen historis dan catat ketidakpastian sesuai sumber.
2. Setelah staging selektif jalankan `node scripts/validate-docs.mjs --strict`. Secara default inventaris berasal dari indeks Git. Kedua mode membaca isi berkas kerja sehingga perubahan yang belum masuk staging dapat memengaruhi hasil.
3. Sebelum commit tinjau diff staged, jalankan tes di bawah dan ulangi validasi pada salinan terisolasi dari indeks Git untuk membuktikan isi yang akan diterbitkan.

| Perintah | Fungsi |
|---|---|
| `node scripts/validate-docs.mjs` | Periksa inventaris, metadata, referensi, anchor dan navigasi tanpa instalasi |
| `node scripts/validate-docs.mjs --help` | Bantuan |
| `node scripts/validate-docs.mjs --json` | JSON tanpa log tambahan |
| `node scripts/validate-docs.mjs --strict` | Gagalkan juga dokumen yang hanya terhubung tidak langsung |
| `node --test scripts/tests/validate-docs.test.mjs` | Fixture sementara terisolasi |

Exit 0 berarti tidak ada pelanggaran fatal, 1 pelanggaran, 2 input atau eksekusi gagal. Parser memeriksa heading ATX, anchor eksplisit, tautan inline, referensi eksplisit dan direktori Git. Contoh fenced dan inline code dilewati. Tidak memeriksa jaringan, rendering, syntax GFM lengkap, HTML kompleks, heading Setext atau nesting arbitrer. Tinjau manual contoh kompleks dan makna persetujuan. Validator tidak menulis file.

Saat menutup milestone, periksa kembali indeks, register, bukti publik, matriks, riwayat kegagalan dan perbaikan, risiko tersisa, baseline dan hasil checkout bersih. Pisahkan acceptance teknis, publikasi, merge dan penerimaan pemilik. P04-05 sampai P04-10 tetap terpisah, termasuk integrasi CI P04-07.


## Template pull request

Sesuai cakupan P04-05, `.github/pull_request_template.md` merupakan formulir operasional GitHub di luar Markdown root dan docs/. Periksa langsung lokasi tunggal, struktur, tabel, checklist kosong, status pengujian dan privasi pada setiap perubahan. Uji pemuatan otomatis setelah integrasi ke default branch. Pendekatan ini menjaga batas inventaris tanpa membuka seluruh .github kepada validator.
