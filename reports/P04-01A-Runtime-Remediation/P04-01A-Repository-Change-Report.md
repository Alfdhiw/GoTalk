# Perubahan repository

Baseline main a23792b85411aad97a5b9d23f035a1d70b5b5378. Awal hanya ?? reports/. Akhir tiga perubahan dan tiga tambahan berikut, serta reports/ lokal. [Status dan pemeriksaan](logs/audit.txt). Tidak ada commit, push atau perubahan staged.

| Berkas | Jenis dan alasan | Keputusan | Risiko dan bukti | Pemulihan |
|---|---|---|---|---|
| .node-version | 24.24.0 menjadi 26.15.1, pilih LTS tervalidasi | NODE-D01–10 | Terminal lama berbeda, fresh.txt | Kembali ke 24.24.0 |
| package.json | engines.node dari >=24.14 <25 ke 26.15.1 | NODE-D01–10 | Patch lain tidak sesuai, Final-3.txt | Pulihkan rentang lama bersama pin |
| .gitattributes | Baru, LF default dan CRLF cmd/bat, biner dikecualikan | FIX-D01–18 | Perbedaan checkout lama, clean-actual.txt | Uji aturan lama secara terisolasi sebelum menarik perubahan |
| docs/engineering/P04-01-Repository.md | Panduan 24.24.0 menjadi 26.15.1 dengan dua tautan | RS-D01–65, FIX-D01–18 | Instruksi usang, diff.txt | Kembalikan paragraf lama bersama pin |
| docs/engineering/P04-01A-Runtime-Compatibility.md | Baru, mencatat perbandingan | NODE-D01–10 | Status LTS berubah, schedule.json | Pertahankan riwayat dan catat keputusan pengganti |
| docs/engineering/Technology-Lifecycle-Policy.md | Baru, kebijakan dan jadwal tinjauan | NODE-D01–10, FIX-D01–18 | Kebijakan usang, tinjau per kuartal | Revisi sesuai keputusan pemilik |
| reports/P04-01A-Runtime-Remediation/ | Bukti lokal baru | FIX-D01–18 | Jalur lokal dalam log, tinjau sebelum dibagikan | Arsipkan terpisah |

[Daftar normalisasi](logs/normalized.txt) mencatat 23 berkas pendamping yang dikonfirmasi sama dengan blob HEAD setelah CRLF diganti LF, termasuk HTML. package.json juga menerima perubahan pin. Angka 23 diagnostik Biome sebelumnya mencakup package.json. [Sebelum](logs/eol-before.txt) dan [sesudah](logs/eol-after.txt). Git diff --check bersih.

Tidak ada pembaruan dependensi. SHA-256 pnpm-lock.yaml utama sebelum dan sesudah 70d38e1eb1a4d124667a96f7cbc74cf41c14c0ea92182bbdf77fb91ce1d30013. Salinan A, B dan Clean memakai LF, SHA-256 cd8aa5f0a54753cb8e154ae2b5c5e7a1505e01dd140e2df48a27406697f2e6a4 sebelum dan sesudah. Perbedaan byte berasal dari akhir baris. Tidak ada perubahan resolusi. Snapshot lokal tidak memuat .venv, laporan atau node_modules. Instalasi dan build menghasilkan artefak yang diabaikan Git. Tidak ada perubahan README, ADR, CI atau Git global.

Bila terjadi regresi, simpan perubahan lokal dan ikuti [pemulihan runtime](../../docs/engineering/P04-01A-Runtime-Compatibility.md). Ulangi seluruh pemeriksaan sebelum promosi.
