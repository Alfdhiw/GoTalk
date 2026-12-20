---
document_id: PRD-M11
title: PRD Privacy and Consent GoTalk
version: 1.0.0
status: Disetujui
approved_at: 2026-12-20
owner: Pemilik Produk
phase: P03
---

# PRD-M11 — Privacy and Consent

GoTalk menjelaskan tujuan pemrosesan sebelum mengakses sumber data. Pengguna dapat meninjau dan mencabut izin per tujuan, mengakses data yang tersimpan dan meminta penghapusan. M0 menggunakan simulasi berizin. Sebelum pilot nyata, dokumentasikan pemeriksaan penyedia, dasar pemrosesan data peserta, kecukupan bukti izin, transfer lintas negara dan risiko yang tersisa.

## Keputusan produk

| ID | Perilaku yang disetujui |
|---|---|
| PC-D01 | Saat registrasi, minta persetujuan Syarat dan Ketentuan serta konfirmasi telah membaca Pemberitahuan Privasi melalui dua pilihan terpisah. Minta izin audio saat fitur digunakan. |
| PC-D02 | Mulai semua pilihan persetujuan dalam keadaan kosong. |
| PC-D03 | Catat ID pengguna, jenis dan status persetujuan, versi kebijakan, waktu pemberian atau pencabutan, serta referensi sesi bila relevan. Minimalkan informasi perangkat dan IP. |
| PC-D04 | Versikan perubahan. Perbaiki typo langsung dan beri tahu perubahan minor bila relevan. Tinjau dampak penyedia baru. Beri tahu perubahan tujuan atau retensi signifikan dan minta persetujuan baru bila diperlukan. |
| PC-D05 | Sebelum pemilih tab Meet di setiap wawancara, jelaskan pemrosesan audio dan minta pengguna mengonfirmasi izin penggunaan GoTalk serta pemrosesan audio. Aktifkan kelanjutan setelah konfirmasi. |
| PC-D06 | Sediakan pernyataan eksplisit dan panduan meminta izin peserta. Catatan mencerminkan pernyataan pengguna. Evaluasi kecukupan bukti izin sebelum pilot. |
| PC-D07 | Pada latihan mandiri, jelaskan pemrosesan suara dan minta izin mikrofon. |
| PC-D08 | Jika dibatalkan sebelum aktivasi, hentikan pemeriksaan, lepaskan sumber, bersihkan data persiapan yang tidak diperlukan dan kembali ke persiapan dengan kuota utuh. |
| PC-D09 | Kelola akses perangkat browser, analisis jawaban, konteks saran AI dan berbagi tab Meet secara terpisah. Analisis dan konteks awalnya nonaktif. Pilihan konteks tersedia saat mikrofon analisis aktif. Berbagi tab memerlukan tindakan pengguna. |
| PC-D10 | Ingat preferensi perangkat yang masih tersedia dan diizinkan. Minta persetujuan pemrosesan pada setiap sesi. |
| PC-D11 | Terapkan pencabutan sesuai tabel kendali di bawah. Jelaskan dampaknya terhadap data terdahulu, analisis, penyimpanan dan penghapusan. |
| PC-D12 | Tampilkan status audio Meet, mikrofon, konteks jawaban dan aktivitas AI di Floating Mode serta Standard Mode dengan ikon, teks dan warna. |
| PC-D13 | Terapkan matriks retensi di bawah. Tinjau durasi operasional dan dasar retensi sebelum produksi. |
| PC-D14 | Proses audio MVP di memori sementara. Gunakan klip simulasi khusus untuk benchmark sesuai tujuannya. |
| PC-D15 | Hapus transkrip lengkap saat sesi berakhir. Sediakan hasil analitik yang disetujui melalui Riwayat. |
| PC-D16 | Batasi analitik pada tanggal, jenis sesi, konteks pekerjaan dan hasil analisis. Gunakan uraian evaluatif tanpa kutipan lengkap, pertanyaan lengkap, informasi pribadi peserta lain atau nominal sensitif yang tidak diperlukan. |
| PC-D17 | Wajibkan mip_opt_out=true untuk setiap permintaan transkripsi Deepgram termasuk koneksi ulang. Aktifkan penyamaran metadata yang didukung dan gunakan ID korelasi acak tanpa nama atau email di tag. Verifikasi penerapan dan biaya sebelum pilot. |
| PC-D18 | Gunakan store=false pada OpenAI Responses API. Kelola konteks di server GoTalk, kirim hanya fakta relevan dan nonaktifkan berbagi data untuk pelatihan. Evaluasi kelayakan Zero Data Retention. Periksa terpisah retensi log pemantauan penyalahgunaan. |
| PC-D19 | Pertimbangkan pilot setelah evaluasi retensi aktual, minimisasi, dasar pemrosesan, pemberitahuan dan risiko tersisa. Jadikan hasil pemeriksaan akun penyedia sebagai bukti kesiapan. |
| PC-D20 | Jelaskan di Privasi & Data bahwa Deepgram memproses audio berizin untuk transkripsi dan OpenAI memproses teks serta konteks berizin untuk saran, terjemahan dan analisis. Sertakan tautan retensi penyedia. |
| PC-D21 | Sebelum M10 mengaktifkan penyedia baru, tinjau tujuan, jenis data, retensi, pelatihan, lokasi dan transfer, penghapusan, kontrak pemrosesan dan keamanan. |
| PC-D22 | Di Pengaturan → Privasi & Data, kelompokkan informasi akun, profil, pekerjaan, analitik, riwayat persetujuan, penyedia, mikrofon dan audio. Sediakan akses ke tinjauan, ekspor dan penghapusan. Gunakan dropdown untuk uraian panjang. |
| PC-D23 | Ekspor data pribadi tersimpan yang dapat diberikan secara sah dalam JSON dan CSV sesuai jenisnya. Wajibkan autentikasi ulang dan tautan sementara khusus pemilik akun. |
| PC-D24 | Izinkan penghapusan per fakta, proyek, lowongan, seluruh profil, satu hasil analitik atau seluruh hasil. Ikuti KB-D16 untuk mengeluarkan fakta terhapus dari konteks sesi dan membatalkan penggunaan yang tertunda. |
| PC-D25 | Jelaskan dampak penghapusan akun, minta autentikasi ulang dan konfirmasi akhir. Nonaktifkan akun, cabut semua sesi login, hentikan pemrosesan aktif, bersihkan data sementara, hapus kredensial, profil, lowongan dan analitik. Konfirmasikan penyelesaian dan jelaskan siklus backup serta catatan terbatas yang wajib dipertahankan. |
| PC-D26 | Mulai penghapusan langsung setelah konfirmasi akhir tanpa masa pembatalan. Bahas pencegahan penyalahgunaan kuota saat pendaftaran ulang di M12 dengan minimisasi dan dasar retensi yang sesuai. |
| PC-D27 | Gunakan HTTPS/WSS, TLS dengan validasi sertifikat, hash kata sandi yang sesuai seperti Argon2id, enkripsi penyimpanan dan backup, pengelolaan secret, cookie Secure dan HttpOnly dengan SameSite sesuai arsitektur, serta pemeriksaan kepemilikan dan otorisasi. |
| PC-D28 | Batasi akses administrator pada status akun, layanan, jumlah sesi, token, biaya dan kategori gangguan sesuai kewenangan. Akses khusus data pribadi memerlukan tujuan sah, pembatasan dan pencatatan akses. |
| PC-D29 | Batasi telemetri pada ID korelasi acak, durasi, latensi, token, kode galat, status dan operasi. Saring CV, kata sandi, API key, audio, transkrip, jawaban, prompt personal, saran dan email yang tidak diperlukan dari log teknis. |
| PC-D30 | Verifikasi insiden, batasi kebocoran, cabut kredensial terdampak, identifikasi data dan pengguna terdampak, lindungi bukti, jalankan pemberitahuan yang diwajibkan, verifikasi mitigasi sebelum pemulihan dan dokumentasikan penyebab serta pencegahan. Rujuk Pasal 46 UU PDP untuk pemberitahuan tertulis paling lambat 3 × 24 jam kepada subjek data dan lembaga serta ketentuan tambahan yang berlaku. |
| PC-D31 | Batasi pilot dan MVP awal untuk usia minimal 18 tahun melalui konfirmasi usia saat registrasi tanpa unggahan KTP secara bawaan. |
| PC-D32 | Sediakan /privacy, /terms, /ai-usage dan /data-deletion dalam bahasa Indonesia dengan tanggal berlaku, versi, identitas pengelola dan kontak privasi. Tinjau dokumen hukum sebelum peluncuran publik. |

## Kendali selama sesi

| Tindakan | Dampak |
|---|---|
| Matikan mikrofon | Hentikan aliran mikrofon dan konteks berbasis mikrofon. Saran Meet dapat berlanjut. Jelaskan keterbatasan analisis. |
| Cabut izin konteks | Keluarkan fakta yang hanya berasal dari mikrofon beserta turunannya dari ringkasan, prompt dan cache saran. Batalkan hasil tertunda terkait. Analisis mengikuti izin tersendiri. |
| Berhenti berbagi tab | Hentikan penerusan Meet dan tahan saran baru. |
| Hentikan audio | Lepaskan semua sumber GoTalk dan ikuti aturan waktu M08. |
| Akhiri sesi | Hentikan pengambilan dan pemrosesan langsung. Tutup sesi dan bersihkan data sementara termasuk saat analisis gagal. |

## Matriks retensi GoTalk

| Data | Batas dan tindakan |
|---|---|
| Email dan hash kata sandi | Selama akun aktif, hapus bersama akun. |
| Profil, pengalaman, keahlian, proyek dan lowongan | Hingga pengguna menghapus data terkait atau akun. |
| PDF CV asli | Hapus setelah ekstraksi berhasil, gagal atau dibatalkan. |
| Draf ekstraksi | Hapus saat disimpan, dibatalkan atau mencapai 24 jam, mana yang lebih dahulu. |
| Audio mentah dan transkrip sementara | Lepaskan audio setelah diproses, hapus versi sementara saat diperbarui dan bersihkan sisa saat penutupan. |
| Transkrip final, ringkasan, riwayat saran dan cache | Selama diperlukan di sesi, paling lama hingga sesi berakhir. |
| Prompt personal | Hapus setelah pemrosesan selesai. |
| Analitik | Hingga dihapus per hasil, seluruhnya atau bersama akun. |
| Log operasional dan keamanan | Hapus otomatis setelah masing-masing 30 dan 90 hari. |
| Catatan penggunaan AI | Hapus atau anonimkan setelah 90 hari. |
| Bukti persetujuan | Batasi sesuai kebutuhan pembuktian dan kebijakan retensi yang ditinjau. |
| Backup terenkripsi | Rotasi otomatis maksimal 30 hari. |

Durasi 24 jam, 30 hari dan 90 hari merupakan parameter kebijakan produk untuk ditinjau sebelum produksi. Jelaskan retensi masing-masing penyedia secara terpisah dari siklus penghapusan GoTalk.

## Skenario pengujian

Seluruh 22 skenario menunggu pengujian.

| ID | Tahap | Skenario dan hasil yang diperiksa |
|---|---|---|
| PC-T01 | MVP | Registrasi dengan pilihan wajib kosong dan usia di bawah batas. Periksa pemblokiran serta keadaan awal checkbox. |
| PC-T02 | MVP | Berikan dan cabut izin. Cocokkan jenis, versi, waktu dan referensi sesi dengan catatan. |
| PC-T03 | MVP | Uji perubahan minor, perubahan tujuan dan penyedia baru. Periksa pemberitahuan serta persetujuan ulang saat diperlukan. |
| PC-T04 | M0 | Tanpa konfirmasi asistensi, pemilih tab belum tersedia. Periksa panduan izin dan alur latihan mandiri. |
| PC-T05 | M0 | Batalkan persiapan. Periksa pelepasan trek, pembersihan dan kuota. |
| PC-T06 | M0 | Wawancara tanpa mikrofon tetap menghasilkan saran Meet. Periksa indikator kedua mode. |
| PC-T07 | M0 | Aktifkan analisis saja. Pastikan ucapan kandidat hanya masuk analisis. |
| PC-T08 | M0 | Aktifkan konteks secara eksplisit. Verifikasi waktu mulai penggunaan dan reset pilihan pada sesi berikutnya. |
| PC-T09 | M0 | Matikan mikrofon. Pastikan aliran dan pemakaian konteks mikrofon berhenti. |
| PC-T10 | M0 | Cabut konteks saat generasi berlangsung. Periksa cache, hasil tertunda dan analisis yang masih diizinkan. |
| PC-T11 | M0 | Tutup sesi normal dan dengan kegagalan analisis. Periksa penghapusan audio dan transkrip serta isi analitik. |
| PC-T12 | M0 | Periksa opt-out Deepgram, penyamaran metadata dan tag pada koneksi awal serta pemulihan. |
| PC-T13 | M0 | Periksa store=false, minimisasi masukan, pengaturan berbagi dan bukti retensi OpenAI. |
| PC-T14 | M0 | Gunakan data simulasi untuk memeriksa penyaringan log, telemetry dan pelaporan galat. |
| PC-T15 | MVP | Uji PDF berhasil, gagal dan batal. Periksa penghapusan file dan kedaluwarsa draf 24 jam. |
| PC-T16 | MVP | Hapus sebagian dan seluruh profil termasuk saat sesi aktif. Periksa konteks dan cache terkait. |
| PC-T17 | MVP | Hapus satu dan semua hasil analitik. Verifikasi hasil terhapus melalui Riwayat. |
| PC-T18 | MVP | Uji ekspor JSON dan CSV, autentikasi ulang, kepemilikan serta tautan kedaluwarsa. |
| PC-T19 | MVP | Konfirmasi penghapusan akun saat beberapa perangkat login. Periksa penghentian sesi, penghapusan dan konfirmasi penyelesaian. |
| PC-T20 | MVP | Uji pemisahan akun, hak minimum administrator dan pencatatan akses khusus. |
| PC-T21 | MVP | Simulasikan insiden dan periksa pembatasan, bukti, penerima, waktu pemberitahuan dan pemulihan. |
| PC-T22 | MVP | Uji rotasi backup dan pemulihan agar data terhapus tidak kembali aktif. Periksa jadwal pembersihan log dan catatan penggunaan. |

## Paket revisi wireframe

Setelah 12 PRD selesai, gabungkan perubahan berikut dengan revisi terdahulu.

- **Landing Page, Register, Dashboard** — tautan kebijakan, pilihan registrasi dan usia, serta pemberitahuan penggunaan pertama.
- **Interview Preparation dan Audio Setup** — konfirmasi izin peserta, panduan meminta izin, pilihan analisis dan konteks terpisah.
- **Floating Mode dan Standard Mode** — indikator aktivitas serta kontrol pencabutan izin.
- **Settings dan History** — Privasi & Data dan penghapusan analitik.
- **Account Deletion dan Data Export** — autentikasi ulang, dampak penghapusan, konfirmasi dan status unduhan.
- **Privacy Policy, Terms and Conditions, AI Usage Policy dan Data Deletion Guide** — empat halaman publik sesuai PC-D32.

## Acuan

[ADR-005](../architecture/ADR-005-Security-Privacy.md) · [Context Engine](PRD-Context-Engine.md) · [Knowledge Base](PRD-Knowledge-Base.md) · [Interview Session](PRD-Interview-Session.md) · [AI Provider Manager](PRD-AI-Provider-Manager.md) · [UU PDP](https://peraturan.go.id/id/uu-no-27-tahun-2022) · [Deepgram Streaming](https://developers.deepgram.com/reference/speech-to-text/listen-streaming) · [OpenAI API Data Controls](https://developers.openai.com/api/docs/guides/your-data)
