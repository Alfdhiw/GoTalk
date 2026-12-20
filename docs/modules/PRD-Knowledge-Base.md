---
document_id: PRD-M07
title: PRD Knowledge Base GoTalk
version: 1.0.0
status: Disetujui
approved_at: 2026-12-20
phase: P03
---

# PRD-M07 — Knowledge Base

Pengguna menyusun profil, meninjau hasil ekstraksi CV dan memilih lowongan untuk sesi. Context Engine menerima fakta terkonfirmasi beserta asalnya. Misalnya, untuk proyek pembayaran marketplace milik tim, formulir menanyakan “Bagian mana yang Anda kerjakan sendiri?” sebelum GoTalk memakai integrasi pembayaran sebagai pengalaman pribadi.

## Keputusan produk

| ID | Persyaratan |
|---|---|
| KB-D01 | Sediakan satu profil per akun dan beberapa konteks lowongan. Pengguna memilih satu lowongan saat mempersiapkan sesi. |
| KB-D02 | Izinkan profil kosong atau parsial. Tampilkan informasi yang tersedia untuk personalisasi. Terapkan contoh bersyarat M05 jika fakta relevan belum tersedia. |
| KB-D03 | Sediakan jenis pengalaman, organisasi atau proyek, peran, periode, kontribusi pribadi, teknologi dan hasil. Pertahankan presisi sumber, misalnya tahun tanpa menebak bulan. |
| KB-D04 | Pisahkan kolom **Tujuan proyek** dan **Kontribusi saya** untuk proyek tim, kuliah, organisasi, magang dan freelance. Kaitkan angka pribadi hanya dengan kontribusi terkonfirmasi. |
| KB-D05 | Pengguna dapat menautkan keahlian ke contoh pengalaman dan mengisi URL portofolio serta deskripsi kontribusi. Gunakan deskripsi terkonfirmasi. Tunda pengambilan isi situs otomatis pada MVP. |
| KB-D06 | Tampilkan batas awal M0 sebelum pemilihan file. Terima satu PDF per unggahan, maksimal 5 MB dan 10 halaman. |
| KB-D07 | Ekstrak PDF dengan teks terbaca. Untuk PDF terkunci, minta salinan yang dapat dibuka. Untuk hasil pindai atau file rusak, tawarkan unggah ulang atau isi manual. Tunda OCR pada MVP awal. Ukur frekuensi kegagalan untuk evaluasi pilot. |
| KB-D08 | Jika sebagian isi terbaca, tampilkan fakta yang berhasil diekstrak dan tandai bagian yang perlu diperiksa. Untuk hasil kosong, tawarkan pengisian manual atau unggah ulang. |
| KB-D09 | Data manual terkonfirmasi melalui **Simpan ke profil**. Hasil impor berstatus **Perlu ditinjau** hingga dikonfirmasi. Simpan asal setiap fakta, misalnya input manual atau nomor halaman PDF. |
| KB-D10 | Kelompokkan hasil per pendidikan, pengalaman atau proyek. Sediakan edit, abaikan dan simpan per kelompok. Sorot nama, angka, jabatan dan kontribusi yang meragukan. Minta keputusan tersendiri untuk konflik. |
| KB-D11 | Tampilkan nilai profil dan usulan CV berdampingan. Pengguna dapat mempertahankan nilai lama, menggantinya atau menyimpan dua periode jabatan berbeda. |
| KB-D12 | Cocokkan organisasi, peran, periode dan isi saat unggah ulang. Simpan satu entri untuk duplikat jelas. Saat peninjauan dibatalkan, hapus draf impor dan file sementara. Pertahankan profil terakhir yang disimpan. |
| KB-D13 | Setiap konteks lowongan mencakup posisi, perusahaan, deskripsi pekerjaan dan catatan perusahaan dari pengguna. Tampilkan pilihan aktif sebelum sesi dimulai. |
| KB-D14 | Tandai persyaratan lowongan dengan asalnya. Keahlian kandidat memerlukan fakta profil terkonfirmasi meski tercantum dalam lowongan. |
| KB-D15 | Kirim hanya fakta relevan untuk pertanyaan. Keluarkan nomor telepon, email, alamat lengkap, nomor identitas dan kontak referensi dari input Answer Engine. Pengguna dapat memeriksa fakta tersimpan. |
| KB-D16 | Terapkan penambahan dan edit biasa pada sesi berikutnya. Saat fakta dihapus, segera keluarkan dari konteks aktif, batalkan hasil tertunda yang bergantung padanya dan cegah penggunaan ulang cache terkait. Jelaskan waktu berlakunya perubahan di layar edit. |
| KB-D17 | Koreksi lisan mengikuti izin konteks M06 selama sesi. Pengguna menyimpan perubahan permanen dengan mengedit dan mengonfirmasi profil. |
| KB-D18 | Sediakan penghapusan per fakta, proyek, konteks lowongan atau seluruh isi profil. Jelaskan cakupan dan minta konfirmasi untuk penghapusan seluruh profil. Penghapusan riwayat analitik dikelola melalui Riwayat. |
| KB-D19 | Sediakan bagi Context Engine fakta milik akun aktif, ID fakta, jenis, isi, asal, status konfirmasi dan hubungan dengan lowongan bila relevan. Seleksi mengikuti batas token M06. |
| KB-D20 | Evaluasi ekstraksi terhadap CV simulasi berlabel. Ukur ketepatan per kolom, fakta terlewat, tambahan tanpa dasar, konflik terdeteksi, waktu ekstraksi dan jumlah koreksi. Laporkan hasil untuk PDF satu kolom, dua kolom dan campuran Indonesia–Inggris. |

Hapus PDF asli segera setelah ekstraksi berhasil. Pada kegagalan, hapus salinan sementara dan pertahankan profil yang sudah tersimpan. Pengguna dapat meninjau hasil ekstraksi setelah file asli dihapus.

## Skenario pengujian M0

Status seluruh skenario: menunggu pengujian.

| ID | Skenario dan hasil yang diperiksa |
|---|---|
| KB-T01 | Mulai persiapan dengan profil kosong atau parsial. Periksa kelanjutan alur dan penggunaan fakta tersimpan. |
| KB-T02 | Gunakan proyek tim dengan kontribusi individu terbatas. Periksa atribusi tujuan, tindakan dan hasil. |
| KB-T03 | Tambahkan URL portofolio dan deskripsi. Periksa asal fakta serta konfirmasi deskripsi. |
| KB-T04 | Bandingkan PDF satu kolom, dua kolom dan campuran bahasa dengan fakta acuan untuk organisasi, jabatan, periode, sertifikasi dan hasil. Catat metrik KB-D20. |
| KB-T05 | Uji tepat pada batas ukuran dan halaman, lalu lampaui masing-masing secara terpisah. Periksa penerimaan atau pesan pemulihan. |
| KB-T06 | Uji PDF terkunci, pindai, rusak dan kosong. Periksa pesan, pembersihan salinan sementara dan keutuhan profil lama. |
| KB-T07 | Uji halaman yang hanya sebagian terbaca. Simpan bagian benar dan lengkapi bagian yang hilang. |
| KB-T08 | Edit, abaikan, konfirmasi dan batalkan impor. Periksa fakta tersimpan, penghapusan PDF asli setelah ekstraksi dan pembersihan draf saat batal. |
| KB-T09 | Impor jabatan atau periode berbeda. Uji pilihan mempertahankan, mengganti dan memisahkan dua periode. |
| KB-T10 | Unggah CV sama dua kali. Verifikasi pengalaman dan sertifikasi bebas duplikasi. |
| KB-T11 | Pilih salah satu dari dua lowongan berbeda. Periksa konteks sesi serta pemisahan syarat lowongan dan fakta kandidat. |
| KB-T12 | Gunakan CV simulasi dengan identitas dan kontak referensi. Periksa masukan aktual Answer Engine untuk seluruh pengecualian KB-D15. |
| KB-T13 | Edit lalu hapus fakta ketika saran sedang dibuat. Verifikasi waktu berlaku, pembatalan hasil tertunda dan pembersihan konteks serta cache terdampak. |
| KB-T14 | Koreksi fakta secara lisan dengan izin konteks aktif. Verifikasi efek sementara dan alur konfirmasi perubahan permanen. |
| KB-T15 | Gunakan dua akun dengan proyek serupa. Hapus profil satu akun dan verifikasi konteks aktif, profil tersimpan, isolasi akses serta keutuhan data akun kedua. |

## Paket revisi wireframe

Setelah seluruh 12 PRD modul inti selesai, sertakan perubahan berikut dalam revisi Figma.

- **Profil** — formulir kontribusi proyek, tinjauan hasil PDF per kelompok dan perbandingan fakta yang berkonflik.
- **Interview Preparation** — pilihan lowongan aktif dan ringkasan kelengkapan profil.
- **Privacy & Data** — kontrol penghapusan dan penjelasan cakupannya.

## Acuan

[PRD Master](../product/PRD-Master-GoTalk.md) · [ADR-005](../architecture/ADR-005-Security-Privacy.md) · [Information Architecture](../design/Information-Architecture.md) · [AI Answer Engine](PRD-AI-Answer-Engine.md) · [Context Engine](PRD-Context-Engine.md)
