# P04-01A • PASS teknis lokal

24 Desember 2026 · main · a23792b85411aad97a5b9d23f035a1d70b5b5378

**37 PASS · 0 FAIL · 0 BLOCKED · 0 NOT TESTED.** Sebelumnya 19 dari 21 lulus. Rentang engine lama menolak Node bawaan dan CRLF memicu 23 kesalahan format. Bukti lama dipertahankan.

[Indeks resmi](https://nodejs.org/dist/index.json) dan [jadwal](https://github.com/nodejs/Release/blob/main/schedule.json) pada 24 Desember 2026 menunjukkan [26.15.1 Lithium](https://nodejs.org/en/blog/release/v26.15.1) sebagai patch Active LTS terbaru hingga fase pemeliharaan mulai 20 Oktober 2027. Akhir dukungan 30 April 2029. Kedua kandidat lulus. Pilih B karena jalur LTS terbaru yang didukung dan tervalidasi. A berada dalam pemeliharaan. C sama dengan B.

| Lingkungan | Node | Tes | Total ms | Bukti |
|---|---|---|---:|---|
| A | v24.24.0 | 5/5 | 197403 | [14 hasil](logs/A.json) |
| B | v26.15.1 | 5/5 | 125092 | [14 hasil](logs/B.json) |
| Clean | v26.15.1 | 5/5 | 103162 | [14 hasil](logs/Clean.json) |
| Final | v26.15.1 | 5/5 | 83979 | [14 hasil](logs/Final.json) |

Per lingkungan 4 berkas tes dan 5 kasus lulus (2 unit, 2 integrasi, 1 E2E). Terminal baru Windows menggunakan 26.15.1 dan pnpm 11.25.0 tanpa aktivasi. Kedua pin proyek selaras. Kebijakan LF dan dokumentasi ditambahkan tanpa upgrade dependensi. Checkout Windows terisolasi dengan core.autocrlf=true lulus tanpa override atau penyuntingan setelah checkout. Browser, health, mock dan penghentian normal terverifikasi.

Tipe Node masih 24, target deployment belum ditentukan dan CI belum diuji. Tidak ada hambatan lokal. Pemilik Produk perlu meninjau perubahan dan menyetujui penerimaan sebelum P04-02. Tidak ada persetujuan sistem yang dibutuhkan. P04-02 belum dimulai. Ruang lingkup hanya fondasi lokal.

- [Kompatibilitas](P04-01A-Runtime-Compatibility-Report.md)
- [Lingkungan](P04-01A-Environment-Remediation-Report.md)
- [Perubahan](P04-01A-Repository-Change-Report.md)
- [Matriks dan eksekusi](P04-01A-Revalidation-Report.md)
- [JSON](P04-01A-Test-Results.json)
- [Risiko](P04-01A-Issues-and-Recommendations.md)
- [Log](logs/) dan [gambar](screenshots/)
