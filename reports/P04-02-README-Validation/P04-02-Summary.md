# P04-02 · BLOCKED untuk verifikasi GitHub

26 Desember 2026 · main · a7f3ca12203529222fd1c78c25a0a57854e85135

README siap ditinjau sebelum publikasi. Panduan P04 menggantikan status P02 yang usang dan memisahkan simulasi lokal dari rencana M0 dan MVP. Seluruh 56 keputusan diterapkan. Lima kelompok tindak lanjut tercakup dengan pemetaan nomor sementara.

**15 PASS · 0 FAIL · 1 BLOCKED · 0 NOT TESTED.** RD-T14 memerlukan tampilan GitHub setelah publikasi. Render lokal lulus, termasuk 2 diagram, 4 tabel, 5 bagian lipat, 26 tautan relatif dan 14 anchor. Ketiga badge dapat diakses.

Clone HTTPS dari GitHub pada baseline dicoba dengan salinan README baru dan dependensi terpisah. pnpm dev, health 200 mode mock, tombol koneksi, check, E2E dan git diff --check lulus. Lima kasus otomatis lulus. Tidak ada galat konsol. Browser ditutup dan port kembali bebas. Lockfile masing-masing tidak berubah. Hash checkout LF berbeda dari workspace CRLF. Hanya README.md berubah pada berkas terlacak. Laporan tetap lokal. Tidak ada commit atau push.

Pemilik Produk perlu meninjau README dan pemetaan FU, lalu mengizinkan publikasi terpisah sebelum RD-T14 diperiksa di GitHub. Penerimaan akhir belum dinyatakan.

[Audit](P04-02-README-Audit.md) · [Keputusan](P04-02-Decision-Traceability.md) · [Penerimaan](P04-02-Acceptance-Report.md) · [JSON](P04-02-Test-Results.json) · [Temuan](P04-02-Issues-and-Recommendations.md) · [Log](logs/) · [Gambar](screenshots/)
