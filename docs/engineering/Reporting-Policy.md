# Kebijakan pelaporan GoTalk

Kebijakan ini berlaku bersama [AGENTS.md](../../AGENTS.md) dan [alur Codex](Codex-Workflow.md). Tujuannya agar peninjau GitHub dapat menilai hasil tanpa akses ke mesin penguji.

## Klasifikasi bukti

| Kelas | Isi dan penanganan |
|---|---|
| PUBLIC READY | Ringkasan, matriks penerimaan, ketertelusuran keputusan disetujui, ringkasan masalah dan bukti non-sensitif yang telah ditinjau |
| SANITIZATION REQUIRED | Buat salinan turunan dengan identitas, jalur, data dan metadata sensitif dihilangkan. Tinjau ulang |
| LOCAL ONLY | Log dan gambar mentah, detail mesin, artefak sementara, diagnostik terperinci dan informasi bisnis internal |
| SENSITIVE REVIEW REQUIRED | Jangan terbitkan kredensial API, token autentikasi, kunci privat, password, transkrip pribadi, audio privat atau data pengguna tanpa redaksi |
| UNVERIFIED | Tahan publikasi sampai pemeriksaan selesai |

## Aturan pelaksanaan

- RP-D01–D04. Terbitkan hanya bukti tersanitasi dengan otorisasi. Gunakan `docs/validation/<milestone>/` untuk dokumen publik dan `reports/<milestone>/` untuk bukti mentah lokal. Pertahankan aturan `/reports/` di [.gitignore](../../.gitignore).
- RP-D05–D07. Jangan unggah log otomatis atau screenshot mentah tanpa peninjauan. Sebelum commit, periksa teks, nama file, metadata, tampilan gambar, tautan dan diff staged. OCR lokal bisa keliru. Bila ragu, tahan berkas. Jangan menguji kredensial ke layanan luar. Laporkan kategori dan lokasi aman, usulkan pencabutan atau rotasi bila ada indikasi aktif dan tunggu otorisasi.
- RP-D08–D10. Untuk setiap milestone yang diuji, tulis ringkasan dan matriks di bawah. Pisahkan SHA baseline, implementasi dan publikasi bukti. Tulis hasil aktual termasuk kegagalan dan batasan. Gunakan tautan relatif ke dokumen tersedia dan referensi GitHub yang terverifikasi. Jangan tautkan bukti privat. Periksa render setelah publikasi bila disyaratkan.
- RP-D11. Inventarisasi laporan lama termasuk berkas tersembunyi dan terabaikan. Periksa tautan filesystem. Cadangkan di luar repository dan lokasi berbagi. Cocokkan path, ukuran serta SHA-256. Bila gagal, hentikan perubahan indeks. Dengan izin dan indeks aman, gunakan `git rm --cached -- <path>` hanya untuk daftar yang diverifikasi. Pastikan salinan asli tetap utuh, periksa aturan ignore, diff staged dan checkout usulan.
- RP-D12. Terapkan aturan ini pada alur Codex dan serah terima. Penghentian pelacakan tidak menghapus riwayat Git. Beri tahu pemilik clone lain agar mencadangkan laporan **sebelum menarik commit penghentian pelacakan**. Jangan menulis ulang riwayat tanpa keputusan tersendiri.

## Templat ringkasan

Gunakan judul milestone, tanggal validasi, tujuan, cakupan, SHA baseline dan implementasi, lingkungan umum, jumlah PASS/FAIL/BLOCKED/NOT TESTED, kasus otomatis unik, temuan, perbaikan, keterbatasan, hasil teknis, status publikasi, penerimaan pemilik dan referensi. Jika SHA publikasi belum tersedia, catat statusnya tanpa mengarang hash.

## Templat matriks

| ID | Kebutuhan | Hasil aktual | Status | Bukti tersanitasi | Catatan |
|---|---|---|---|---|---|
| ID uji | Kondisi yang diharapkan | Observasi | NOT TESTED | Belum ada | Alasan belum diuji |

Gunakan PASS untuk bukti sesuai, FAIL untuk penyimpangan, BLOCKED untuk prasyarat terhambat. Bedakan uji ulang dari kasus unik. Contoh tersedia di [ringkasan P04-02](../validation/P04-02/Summary.md).
