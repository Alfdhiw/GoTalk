# Audit README lama

Sebelumnya ringkasan historis P01–P02. Kini panduan P04 menghubungkan langkah awal, hasil simulasi dan referensi keputusan. Pemeriksaan 12 tautan lokal lama menemukan 0 berkas hilang. Anchor 13.1 visi sesuai judul sumber. Akses Notion tergantung izin.

| Bagian lama | Temuan | Tindakan | Bagian baru | Alasan dan acuan |
|---|---|---|---|---|
| Judul dan roadmap | Identitas dan URL masih berlaku | KEEP | GoTalk dan Dokumentasi | Nama proyek dan tautan resmi |
| Fase dan ADR | P02 dan draf ADR-002 sudah usang | UPDATE | Status P04 dan Arsitektur | Instruksi pemilik, ADR-002 v1.0.0 disetujui |
| Deskripsi | Tujuan produk berpotensi terbaca sebagai fitur aktif | REWRITE | Cakupan produk | Product-Vision, Product-Scope-MVP dan App.tsx |
| P01-01 hingga P01-05 | Riwayat panjang, keputusan dan rincian bisnis berulang | MOVE TO REFERENCE | Dokumentasi dan roadmap | P01-Approval, product/README dan Review-Log mempertahankan akses |
| Repository Git | Instruksi persiapan remote sudah kedaluwarsa | REMOVE | Instalasi | Origin sudah terhubung. Larangan kredensial dipertahankan |
| Belum ada onboarding | Versi, instalasi dan simulasi belum dijelaskan | ADD | Panduan cepat | .node-version, manifest, Vite dan Fastify |
| Belum ada peta teknis | Rancangan M0 perlu dipisah dari HTTP aktif | ADD | Arsitektur hingga Struktur | System-Architecture, kontrak dan konfigurasi |
| Belum ada panduan QA | E2E terpisah dari check | ADD | Perintah, Pengujian dan Kendala | package.json, Playwright dan bukti P04-01A |
| Belum ada tautan engineering | Kebijakan runtime sulit ditemukan | ADD | Dokumentasi dan Kontribusi | docs/engineering dan keputusan P04 |

[Inventaris sumber](logs/sources.json) merangkum dokumen acuan. Keputusan untuk masa depan dipisahkan dari implementasi berdasarkan source code. Tidak ada dokumen acuan yang diedit.
