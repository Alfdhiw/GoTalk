---
title: Review dan Persetujuan ADR M0 GoTalk
version: 1.0.0
status: Disetujui
approved_at: 2026-12-14
---

# Review dan Persetujuan ADR M0 GoTalk

## Baseline yang disetujui (RV-01 sampai RV-03)

| ADR | Cakupan M0 |
|---|---|
| ADR-001 | React/Vite, Node.js/TypeScript dan WebSocket melalui server GoTalk. |
| ADR-002 | Izin, isolasi sumber, PCM 16-bit mono 16 kHz per sumber, resampling dan penanganan antrean. |
| ADR-003 | Deepgram Nova-3 Multilingual, alur deteksi pertanyaan dan integrasi model saran yang dapat dikonfigurasi. |
| ADR-004–ADR-007 | Penyimpanan sementara, rekaman simulasi, arsitektur modul dan sesi, serta metering per aliran dan pengukuran token. |
| ADR-008 | Koneksi sesi dan penerusan audio untuk M0. API satu origin dan autentikasi web untuk pilot. Penyedia cloud, wilayah, kapasitas, gateway dan topologi deployment berstatus Proposed. |
| ADR-009 | Matriks pengujian, benchmark dan observabilitas tanpa isi sensitif. |

Tetapkan satu kandidat model saran melalui konfigurasi server sebelum pengujian alur penuh. Pilihan model pilot mengikuti hasil M0. Benchmark tiga klip membuktikan jalur transkripsi Deepgram pada klip uji.

## Bukti M0 yang harus dikumpulkan (RV-04)

| Skenario | Bukti yang dicatat |
|---|---|
| Izin, sumber dan panggilan | Verifikasi izin tab dan mikrofon, mikrofon ditolak, sumber terisolasi, video tidak dikirim, dan panggilan tetap terdengar. |
| Gangguan | Uji antrean saat koneksi melambat, pemilihan ulang tab, koneksi putus, dan penyedia gagal. Periksa bahwa saran ditahan dan saran lama tidak tampil kembali sebagai saran baru. |
| Penutupan | Verifikasi pengambilan dan penerusan audio berhenti, konteks sementara dilepas, dan hasil yang tersedia tampil. Ulangi untuk analisis gagal. |
| Alur saran | Ukur latensi dari akhir pertanyaan sampai saran tampil, waktu per tahap, kesesuaian dengan fakta kandidat, penggunaan token dan biaya. |

Ambang penerimaan ditetapkan dari bukti M0 sebelum M1.

- [System Architecture](System-Architecture.md)
- [Data Model v1](Data-Model-v1.md)
