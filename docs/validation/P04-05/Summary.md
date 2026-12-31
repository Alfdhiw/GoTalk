# P04-05 — Ringkasan validasi

**Review pramerge · 30 Desember 2026 · Mode B · R2**
Branch docs/p04-05-contributing dari a54fd2a055d27634e8ab2db0e2d26f6d8a1183df.

Tujuannya menyatukan cara kontribusi, otorisasi dan review GoTalk. Perubahan terbatas pada panduan, alur kerja, template PR, referensi, indeks, register dan bukti publik. [Matriks penerimaan](Acceptance-Matrix.md) memuat 39 PASS, 0 FAIL, 1 BLOCKED dan 0 NOT TESTED. Saat pramerge CT-T13 menunggu pemeriksaan formulir PR baru setelah template tersedia pada default branch. Pengisian manual tidak menguji pemuatan otomatis.

## Keputusan yang diterapkan

Seluruh 126 keputusan dituangkan dalam [panduan kontributor](../../../CONTRIBUTING.md), [alur operasional](../../engineering/Contribution-Workflow.md) dan template. Pengembang solo dibantu AI, dengan keputusan akhir pada pemilik. GitHub Flow memakai branch pendek, Conventional Commits dan review PR. Squash Merge menjadi default bila integrasi disetujui. Mode A lokal, B sampai review GitHub, C memerlukan izin integrasi eksplisit. Kebijakan ini bersifat dokumenter. Penegakan CI dan proteksi branch berada di P04-07 dan P04-08.

- CT-D01–10 · Mandat dan tanggung jawab · CT-T04
- CT-D11–22 · GitHub Flow · CT-T06
- CT-D23–30 · GitHub Flow · CT-T07
- CT-D31–42 · Conventional Commits · CT-T09
- CT-D43–56 · Pull request dan review · CT-T11
- CT-D57–66 · Klasifikasi risiko · CT-T15
- CT-D67–78 · Implementasi dan matriks pengujian · CT-T16
- CT-D79–88 · Integrasi dan verifikasi · CT-T26
- CT-D89–96 · Rollback dan insiden · CT-T29
- CT-D97–108 · Kontribusi AI dan Definition of Done · CT-T23
- CT-D109–120 · Kontribusi AI dan Definition of Done · CT-T32
- CT-D121–126 · Mandat dan tanggung jawab · CT-T31

## Bukti teknis dan batasan

- Inventaris berubah dari 63 ke 67 dokumen, termasuk 9 ADR, 12 PRD, 7 dokumen engineering dan 13 validasi. Register mempertahankan ID dan bukti lama. Template operasional di .github diperiksa langsung untuk lokasi, format dan checklist kosong sesuai pengecualian kebijakan.
- Validator ketat dengan dan tanpa berkas baru lulus. Sebanyak 50 dari 50 tes validator lulus. Pengujian berbasis dampak menggunakan mock, instalasi terkunci, pnpm check termasuk lint, format, typecheck, 2 unit, 2 integrasi dan build, serta 1 E2E terpisah. Semua lulus pada salinan bersih. Pada percobaan pertama Playwright mencapai batas 60 detik saat menunggu server. Pengulangan pada tree yang sama lulus tanpa perubahan konfigurasi. Lockfile workspace menggunakan CRLF sedangkan checkout menggunakan LF sesuai atribut Git. SHA-256 workspace tetap dan berkas checkout identik dengan blob baseline.
- Pemeriksaan diff dan path tidak menemukan rahasia atau bukti mentah untuk publikasi. Kode aplikasi dan dependensi tetap. Hasil lokal tidak menutup FU-14 terkait variasi path Windows.
- Pemilik perlu meninjau batas izin, risiko dan bukti sebelum memutuskan integrasi. Mode B tidak mengizinkan merge. Pada tahap pramerge verifikasi CT-T13 dan penerimaan akhir masih diperlukan.

## Simulasi keputusan

Seluruh 15 skenario sesuai harapan dalam penelusuran aturan secara manual. Tidak ada eksekusi produksi, rollback nyata atau akses AI berbayar.

| ID | Masukan | Risiko / Mode | Harapan | Hasil simulasi | Acuan dalam alur | Status | Batas |
|---|---|---|---|---|---|---|---|
| CW-S01 | Perubahan typo dokumentasi dengan Mode C yang telah memperoleh izin penuh. | R1 / C | Integrasi hanya setelah tes dan proteksi | Tinjau diff dan tes sebelum integrasi | Mandat dan tanggung jawab | PASS | Simulasi keputusan |
| CW-S02 | Perubahan dokumentasi governance dengan Mode B. | R2 / B | Review via PR | Ajukan PR tanpa merge | Mandat dan tanggung jawab | PASS | Simulasi keputusan |
| CW-S03 | Perubahan frontend dengan Mode B. | R2 / B | Uji alur pengguna | Uji UI dan E2E lalu ajukan PR | Implementasi dan matriks pengujian | PASS | Simulasi keputusan |
| CW-S04 | Penambahan dependency tanpa izin. | R3 / A | Tahan instalasi | Minta izin penambahan | Implementasi dan matriks pengujian | PASS | Simulasi keputusan |
| CW-S05 | Upgrade major tanpa persetujuan. | R3 / B | Tahan upgrade | Minta evaluasi major | Implementasi dan matriks pengujian | PASS | Simulasi keputusan |
| CW-S06 | Perubahan autentikasi yang memerlukan review risiko. | R3 / B | Review akses | Uji akses dan siapkan pemulihan | Implementasi dan matriks pengujian | PASS | Simulasi keputusan |
| CW-S07 | Permintaan penggunaan AI berbayar tanpa batas biaya. | R3 / A | Blokir biaya | Gunakan mock hingga batas disetujui | Kontribusi AI dan Definition of Done | PASS | Simulasi keputusan |
| CW-S08 | Raw log terdeteksi pada staging. | R3 / B | Blokir publikasi | Keluarkan log dari staging dan cek ulang | Dokumentasi dan staging | PASS | Simulasi keputusan |
| CW-S09 | PR memiliki mandatory test FAIL. | R2 / B | Tahan PR | Perbaiki dan uji ulang sebelum siap merge | Mandat dan tanggung jawab | PASS | Simulasi keputusan |
| CW-S10 | Pemeriksaan tidak relevan dengan alasan yang sah. | R1 / B | N/A beralasan | Catat alasan pengecualian | Pull request dan review | PASS | Simulasi keputusan |
| CW-S11 | Mode B menerima permintaan merge tanpa otorisasi baru. | R2 / B | Tolak merge | Tunggu mandat baru | Mandat dan tanggung jawab | PASS | Simulasi keputusan |
| CW-S12 | Mode C menghadapi branch protection. | R2 / C | Patuhi proteksi | Tunggu required checks | Integrasi dan verifikasi | PASS | Simulasi keputusan |
| CW-S13 | Perubahan yang memerlukan rollback source code. | R2 / C | Pemulihan kode | Tinjau SHA, revert melalui PR dan uji ulang | Rollback dan insiden | PASS | Simulasi keputusan |
| CW-S14 | Perubahan database dengan potensi kehilangan data. | R4 / A | Cegah kehilangan data | Tahan tindakan, simulasi restore dan minta izin | Klasifikasi risiko | PASS | Simulasi keputusan |
| CW-S15 | Konflik antara implementasi aktual dan keputusan ADR. | R3 / B | Eskalasi konflik | Isolasi konflik ADR dan minta keputusan pemilik | Implementasi dan matriks pengujian | PASS | Simulasi keputusan |


## Hasil pascamerge P04-05

Pada 31 Desember 2026 pemilik mengonfirmasi bahwa template terisi otomatis sebelum pengisian manual. Observasi pemilik dicatat dalam [PR #3](https://github.com/Alfdhiw/GoTalk/pull/3). CT-T13 PASS pascamerge membawa hasil P04-05 dari 39 PASS dan 1 BLOCKED menjadi 40/40 PASS. EC-T13 menguji duplikasi variabel secara terpisah.
