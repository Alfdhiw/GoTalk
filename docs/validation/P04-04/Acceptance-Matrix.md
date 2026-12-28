# P04-04 — Matriks penerimaan

[Ringkasan](Summary.md)

| ID | Persyaratan | Metode | Hasil aktual | Bukti | Status | Batasan |
|---|---|---|---|---|---|---|
| DI-T01 | Indeks utama tersedia dan dapat dibaca. | Baca indeks | Navigasi menurut kategori tersedia | docs/INDEX.md | PASS | Snapshot Git |
| DI-T02 | Inventaris seluruh dokumentasi dalam scope berhasil. | Bandingkan inventaris Git | 63 dokumen dalam cakupan | 95 berkas Git, 32 di luar cakupan | PASS | Snapshot Git |
| DI-T03 | Seluruh dokumen wajib memiliki entri registry. | Cocokkan himpunan path | 63 terdaftar, 0 terlewat | unregisteredDocuments kosong | PASS | Snapshot Git |
| DI-T04 | Tidak terdapat ID duplikat. | Hitung ID unik | 63 ID berbeda | Set ID register | PASS | Snapshot Git |
| DI-T05 | Seluruh path dokumen terdaftar tersedia. | Periksa berkas | 63 path ditemukan | Inventaris Git dan sistem berkas | PASS | Snapshot Git |
| DI-T06 | Seluruh tautan relatif dalam cakupan valid. | Resolusi relatif | 0 tautan rusak | Validator mode ketat | PASS | Markdown yang didukung |
| DI-T07 | Seluruh anchor navigasi dalam cakupan valid. | Cocokkan fragmen dengan heading | 0 anchor rusak | Validator dan fixture anchor | PASS | Markdown yang didukung |
| DI-T08 | Kapitalisasi path sesuai Git. | Bandingkan ejaan path | 0 selisih kapitalisasi | Git dan fixture case | PASS | Markdown yang didukung |
| DI-T09 | Seluruh ADR-001 sampai ADR-009 terdaftar. | Periksa urutan ID | 9 ADR berurutan | Kategori ADR | PASS | Bukti sumber yang tersedia |
| DI-T10 | Seluruh 12 PRD P03 terdaftar. | Hitung PRD | 12 PRD | Kategori PRD | PASS | Bukti sumber yang tersedia |
| DI-T11 | Dokumen P01 terdaftar. | Telusuri cakupan produk | 9 entri kategori Produk | Indeks dan register P01 | PASS | Bukti sumber yang tersedia |
| DI-T12 | Dokumentasi engineering terdaftar. | Hitung kebijakan dan panduan | 6 dokumen | Kategori Engineering | PASS | Bukti sumber yang tersedia |
| DI-T13 | Seluruh dokumen validasi publik terdaftar. | Bandingkan direktori validasi | 11 entri termasuk indeks | Indeks dan lima pasang bukti | PASS | Bukti sumber yang tersedia |
| DI-T14 | Technology Lifecycle Policy terhubung dan FU-07 terpenuhi. | Ikuti tautan kebijakan | FU-07 terpenuhi secara teknis | Technology-Lifecycle-Policy.md | PASS | Bukti sumber yang tersedia |
| DI-T15 | Status dokumen sesuai bukti persetujuan. | Tinjau status sumber | Persetujuan dipisahkan dari bukti uji | Register dan riwayat persetujuan | PASS | Bukti sumber yang tersedia |
| DI-T16 | Status Proposed dan On Hold dipertahankan sesuai sumber. | Periksa keputusan bersyarat | Status sumber dipertahankan | Infrastruktur cloud ADR-008 tetap Proposed | PASS | Bukti sumber yang tersedia |
| DI-T17 | Status dokumen, implementasi dan validasi dibedakan. | Periksa skema | Tiga bidang status terpisah | documentStatus, implementationStatus, validationStatus | PASS | Bukti sumber yang tersedia |
| DI-T18 | Metadata versi tidak dikarang. | Tinjau versi | Versi tanpa bukti dibiarkan kosong | Nilai null pada register | PASS | Bukti sumber yang tersedia |
| DI-T19 | Riwayat keputusan lama tetap tersedia. | Bandingkan dengan baseline | Riwayat lama tetap ada | P04-01 dan P04-02 mencatat hasil awal | PASS | Bukti sumber yang tersedia |
| DI-T20 | Tidak terdapat referensi privat yang tidak diizinkan. | Pindai tujuan tautan | Tidak ada tautan privat terlarang | Validator dan tinjauan diff | PASS | Tinjauan statis |
| DI-T21 | Tidak ditemukan informasi sensitif pada register publik berdasarkan pemeriksaan yang dilakukan. | Tinjau nilai metadata | Tidak ditemukan rahasia | Register publik dan pemeriksaan pola | PASS | Tinjauan statis |
| DI-T22 | JSON registry valid. | Parse JSON | Skema 1.0.0 terbaca | Document-Registry.json | PASS | Kasus uji lokal |
| DI-T23 | Registry dan indeks konsisten. | Bandingkan tabel dalam marker dan ubah heading | 63 baris cocok, selisih tetap ditolak | DI-I11, DI-AT01 hingga DI-AT07 | PASS | Kasus uji lokal |
| DI-T24 | Validator mendeteksi fixture broken link. | Uji tautan hilang | Ditolak dengan kode broken | Fixture broken | PASS | Kasus uji lokal |
| DI-T25 | Validator mendeteksi fixture duplicate ID. | Uji ID sama | Ditolak dengan kode duplicate-id | Fixture duplicate-id | PASS | Kasus uji lokal |
| DI-T26 | Validator mendeteksi fixture unregistered document. | Uji dokumen tambahan | Ditolak dengan kode unregistered | Fixture unregistered | PASS | Kasus uji lokal |
| DI-T27 | Validator berjalan tanpa dependency baru. | Jalankan Node.js tanpa instalasi | Empat mode berhasil | Modul bawaan dan Git | PASS | Kasus uji lokal |
| DI-T28 | Clean checkout validation berhasil. | Uji salinan indeks Git | Validator dan 50 tes lulus | Tree terisolasi sebelum instalasi | PASS | Lingkungan lokal |
| DI-T29 | Source code aplikasi dan dependency tidak berubah serta regression testing berhasil. | Bandingkan diff dan uji regresi | Instalasi terkunci, check dan E2E lulus | Sembilan berkas sejak main, tujuh pada koreksi | PASS | Lingkungan lokal |
| DI-T30 | Ringkasan publik, acceptance matrix dan decision traceability tersedia. | Periksa bukti | Dua laporan publik dan 91 baris lokal | DI-D01 sampai DI-D90 dan FU-07 | PASS | Penerimaan pemilik tertunda |

## Pengujian tambahan setelah tinjauan independen

Baseline af52405122b4d15389129ab0736c267bbb65f1e4. Setiap fixture dijalankan dalam repositori Git terisolasi. Tes memeriksa kode keluar, JSON, isi berkas dan indeks Git. Penolakan yang sesuai harapan berarti tes lulus.

| ID | Skenario | Harapan validator | Hasil validator | Sesuai | Tes |
|---|---|---|---|---|---|
| DI-AT01 | Heading berubah | PASS | PASS (0) | Ya | PASS |
| DI-AT02 | Heading dan judul tabel berbeda dari register | FAIL | FAIL (1) index-mismatch | Ya | PASS |
| DI-AT03 | START hilang | FAIL | FAIL (1) registry-start-missing | Ya | PASS |
| DI-AT04 | END hilang | FAIL | FAIL (1) registry-end-missing | Ya | PASS |
| DI-AT05 | END ganda | FAIL | FAIL (1) registry-marker-duplicate | Ya | PASS |
| DI-AT06 | Urutan terbalik | FAIL | FAIL (1) registry-marker-order | Ya | PASS |
| DI-AT07 | Tabel kosong | FAIL | FAIL (1) registry-table-empty | Ya | PASS |
| DI-AT08 | Dokumen baru tanpa entri | FAIL | FAIL (1) unregistered | Ya | PASS |
| DI-AT09 | Laporan privat diabaikan | PASS | PASS (0) | Ya | PASS |
| DI-AT10 | Dokumen baru terdaftar dan tertaut | PASS | PASS (0) | Ya | PASS |
