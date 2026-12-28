# P04-04 — Ringkasan validasi

[Matriks](Acceptance-Matrix.md)

## Finalisasi teknis pada 28 Desember 2026

**PASS** untuk 40 skenario, meliputi 10 skenario tambahan dan 30 dari 30 kriteria [penerimaan](Acceptance-Matrix.md). Penutupan administratif dan pembaruan Notion memerlukan pemeriksaan independen setelah integrasi.

Pengujian awal menggunakan branch docs/p04-04-index-navigation dengan baseline 483650b2eb96d5b5a8a4b5f0351492c489d63f9c ditambah perubahan P04-04. Tree Git saat regresi awal adalah 4fbd262392cc73e961032a58d08ed75ae33967a0. Setelah regresi, hasil dimasukkan ke laporan, indeks dan register lalu validasi dokumentasi diulang. SHA publikasi dapat diperiksa melalui riwayat branch.

## Cakupan dan hasil

Tujuannya memudahkan pencarian dokumen serta mendeteksi tautan putus, metadata tidak konsisten dan dokumen yang terlewat. Dari 95 berkas Git, 63 masuk cakupan dan semuanya terdaftar, termasuk 9 ADR, 12 PRD, 6 dokumen engineering dan 11 dokumen validasi. Tidak ada ID ganda, dokumen yatim atau tautan relatif rusak.

| Keputusan | Penerapan dan bukti | Uji terkait |
|---|---|---|
| DI-D01–10 | [Indeks utama](../../INDEX.md) menyediakan navigasi per kategori | DI-T01, DI-T06–08 |
| DI-D11–20 | Inventaris Git membatasi cakupan pada dokumentasi proyek | DI-T02–05, DI-T09–13 |
| DI-D21–28 | [Register JSON](../../Document-Registry.json) menyimpan identitas stabil dan path | DI-T04–05, DI-T22–23 |
| DI-D29–38 | [Kebijakan](../../engineering/Documentation-Policy.md) membedakan status dokumen, implementasi dan validasi | DI-T15–17 |
| DI-D39–50 | Versi mengikuti sumber. Riwayat hasil awal tetap tersedia | DI-T18–19 |
| DI-D51–60 | Referensi persetujuan, validasi dan penggantian memakai ID | DI-T14–17, DI-T23 |
| DI-D61–70 | FU-07 terpenuhi secara teknis melalui indeks, register dan tautan ke [kebijakan siklus teknologi](../../engineering/Technology-Lifecycle-Policy.md) | DI-T12–14 |
| DI-D71–80 | [Validator](../../../scripts/validate-docs.mjs) dan [tes terisolasi](../../../scripts/tests/validate-docs.test.mjs) memeriksa struktur dan tautan | DI-T22–28 |
| DI-D81–90 | Instruksi pemeliharaan dan [indeks validasi](../INDEX.md) menghubungkan perubahan dengan bukti | DI-T19–21, DI-T29–30 |

Seluruh 90 keputusan diterapkan. Status Approved pada ADR-008 tetap terpisah dari usulan infrastruktur cloud yang berstatus Proposed.

## Pengujian awal dan batasan

Node.js 26.15.1 dan Git menjalankan validator tanpa paket tambahan. Mode standar, JSON, ketat dan bantuan berhasil. Sebanyak 35 dari 35 tes lulus di repositori dan pada salinan bersih sebelum instalasi. Kedua eksekusi menguji kasus yang sama.

Pada percobaan awal, Vitest gagal memuat App.test.tsx saat path sementara Windows memakai bentuk pendek dan panjang yang berbeda. Pengujian diulang pada tree yang sama di direktori tanpa spasi, tanpa perubahan konfigurasi atau tes.

Dengan pnpm 11.25.0, instalasi frozen-lockfile, pnpm check termasuk pengujian dan build, serta pnpm test:e2e lulus. Kode aplikasi, manifest dan lockfile tetap sama. Pengujian menggunakan simulasi lokal tanpa layanan AI berbayar.

Validator memeriksa sintaks Markdown yang didukung secara lokal. Ketersediaan situs eksternal, rendering GitHub dan makna persetujuan memerlukan pemeriksaan tersendiri. M0 tetap menunggu pengujian. Tidak ada hambatan teknis yang tersisa untuk peninjauan branch.

## Koreksi setelah tinjauan independen

Baseline koreksi adalah af52405122b4d15389129ab0736c267bbb65f1e4. Tinjauan setelah hasil awal 30/30 dan 35/35 PASS menemukan DI-I11. Pemeriksaan tabel bergantung pada heading Navigasi. Dalam salinan terisolasi, judul salah menghasilkan index-mismatch tetapi lolos setelah heading diganti menjadi Daftar Dokumen. Kini satu pasangan marker HTML GOTALK:REGISTRY:START dan GOTALK:REGISTRY:END membatasi tabel. Judul salah ditolak pada kedua heading. DI-T23 sudah diuji ulang. DI-AT06 juga memastikan marker terbalik menghasilkan registry-marker-order setelah koreksi kategori galat.

DI-I13 ditangani dengan opsi --include-untracked yang menambahkan berkas baru sesuai cakupan tanpa menyertakan berkas yang diabaikan Git. Mode standar tetap menggunakan inventaris tracked. Keduanya membaca berkas kerja. Snapshot indeks Git diperiksa terpisah.

Validasi ketat mencakup 63 dokumen termasuk 9 ADR dan 12 PRD, dengan 661 tautan diperiksa. Semua entri sesuai, tanpa ID ganda, dokumen terlewat atau tautan internal rusak. Hasil akhir mencakup 30/30 kriteria utama, 10/10 skenario tambahan dan 50/50 tes validator unik (35 lama, 10 wajib dan 5 tambahan). FU-07 tetap terpenuhi secara teknis.

Regresi lokal pada salinan bersih mencakup instalasi terkunci, lint, format, typecheck, 2 tes unit, 2 integrasi, build dan 1 E2E dengan mock. Seluruhnya lulus. DI-I12 tetap terbuka sebagai FU-14 untuk P04-07 guna menguji kompatibilitas path pendek dan panjang Windows pada pengujian lokal dan CI. Ulangi skenario dengan dan tanpa spasi di workspace sementara, bandingkan alias pendek dengan path panjang pada runner Windows, lalu gunakan runner Linux sebagai pembanding. Catat versi runtime dan hasil pengulangan untuk menilai reproduktibilitas.

Verifikasi publikasi dan integrasi mengacu pada riwayat Git. Pembaruan Notion dan penutupan administratif menunggu pemeriksaan independen ChatGPT.
