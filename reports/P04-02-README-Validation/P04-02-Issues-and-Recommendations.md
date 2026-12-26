# Temuan dan tindakan yang disarankan

| Tingkat | Temuan dan bukti | Dampak | Tindakan | Fase |
|---|---|---|---|---|
| High | RD-T14 hanya memiliki screenshots/README.png lokal | Tampilan GitHub belum terbukti | Setelah publikasi yang disetujui, periksa badge, anchor, tabel, details dan kedua diagram pada halaman repository | Finalisasi P04-02 |
| Medium | Lampiran menyebut FU tanpa menguraikan setiap ID | Urutan penelusuran mungkin berbeda | Konfirmasi pemetaan lima kelompok di matriks | Review P04-02 |
| Low | Git menolak clone dari jalur lokal karena kepemilikan folder | Clone lokal tidak dipakai | Clone HTTPS resmi berhasil tanpa mengubah trust global | P04-02, terselesaikan |
| Low | Pemeriksa awal menganggap pagar kode sebagai inline code | Hasil awal keliru | Pisahkan pemeriksaan pagar kode dan inline, pengujian ulang lulus | P04-02, terselesaikan |

Log instalasi berasal dari checkout terpisah dengan cache paket pengguna dan Chromium yang sudah ada. CA sistem aktif pada sesi uji, verifikasi TLS tetap berlaku. Tidak ada instalasi ulang browser. Tidak ada pengujian M0 atau akses API AI.
