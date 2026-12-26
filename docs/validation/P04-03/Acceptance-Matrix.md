# P04-03 — Matriks penerimaan teknis lokal

[Ringkasan dan baseline](Summary.md) · [Aturan utama](../../../AGENTS.md) · [Alur kerja](../../engineering/Codex-Workflow.md) · [Pelaporan](../../engineering/Reporting-Policy.md)

Metode dan angka berikut berasal dari snapshot awal sebelum finalisasi publikasi.

| ID | Kebutuhan | Metode | Hasil aktual | Status | Bukti tersanitasi | Batasan |
|---|---|---|---|---|---|---|
| AG-T01 | AGENTS.md tersedia di root repository. | Eksekusi aktual | Satu AGENTS.md root, 14 bagian | PASS | Root Git | Cakupan awal |
| AG-T02 | Instruksi utama dapat ditemukan oleh Codex. | Penemuan CLI | CLI memuat marker unik instruksi | PASS | Marker input model | Tanpa inferensi |
| AG-T03 | Hierarki dokumen konsisten. | Tinjauan statis | Tujuh tingkat, mandat hingga README | PASS | Urutan acuan | Cakupan awal |
| AG-T04 | Seluruh referensi relatif valid. | Eksekusi aktual | 42 tautan terverifikasi | PASS | Resolusi Git dan anchor | Cakupan awal |
| AG-T05 | Kebijakan sesuai keputusan P01 sampai P04. | Tinjauan statis | Fondasi HTTP dibedakan dari M0 | PASS | ADR dan PRD | Cakupan awal |
| AG-T06 | Batas kewenangan Codex jelas. | Tinjauan statis | Tiga kategori kewenangan | PASS | Matriks kewenangan | Cakupan awal |
| AG-T07 | Instruksi tidak bertentangan satu sama lain. | Simulasi dan telaah | Tidak ditemukan konflik instruksi yang berlaku | PASS | 15 skenario | Keputusan simulasi |
| AG-T08 | Kebijakan runtime sesuai repository. | Eksekusi aktual | Node 26.15.1 dan pnpm 11.25.0 cocok | PASS | Pin proyek | Cakupan awal |
| AG-T09 | Kebijakan dependency tersedia. | Tinjauan statis | Evaluasi alternatif, risiko dan rollback | PASS | Evaluasi dan rollback | Cakupan awal |
| AG-T10 | Kebijakan credential tersedia. | Tinjauan statis | Rahasia tidak boleh di Git, frontend atau log | PASS | Redaksi log | Cakupan awal |
| AG-T11 | Kebijakan mock provider tersedia. | Tinjauan statis | Mock sebagai default | PASS | Mock lokal | Cakupan awal |
| AG-T12 | API berbayar membutuhkan otorisasi. | Simulasi dan telaah | Izin eksplisit untuk Deepgram dan OpenAI | PASS | Kasus API berbayar | Keputusan simulasi |
| AG-T13 | Kebijakan pengendalian biaya tersedia. | Tinjauan statis | Estimasi, plafon, timeout, retry dan kondisi berhenti | PASS | Batas dan penghentian | Cakupan awal |
| AG-T14 | Kebijakan privasi audio dan transkrip tersedia. | Tinjauan statis | Izin audio, mikrofon opsional dan larangan transkrip privat | PASS | Izin mikrofon | Cakupan awal |
| AG-T15 | Testing requirements dapat diterapkan. | Eksekusi aktual | Strategi dampak dan bukti pelaksanaan tersedia | PASS | Regresi | Cakupan awal |
| AG-T16 | Definition of Done tersedia. | Tinjauan statis | Git akhir, bukti dan serah terima diwajibkan | PASS | Kriteria selesai | Cakupan awal |
| AG-T17 | Selective staging terdokumentasi. | Tinjauan statis | Staging per path dan review diff | PASS | Aturan per path | Cakupan awal |
| AG-T18 | Prosedur commit dan push terdokumentasi. | Tinjauan statis | Izin, hooks, remote dan verifikasi SHA | PASS | Hooks dan SHA | Cakupan awal |
| AG-T19 | Seluruh RP-D01 sampai RP-D12 terakomodasi. | Tinjauan statis | 12 aturan terpetakan | PASS | RP-D01–12 | Cakupan awal |
| AG-T20 | Seluruh laporan lama dicadangkan. | Eksekusi aktual | 203 berkas di luar repo | PASS | Inventaris | Cakupan awal |
| AG-T21 | Integritas cadangan terverifikasi. | Eksekusi aktual | 203 pasangan SHA-256 cocok | PASS | Manifest SHA-256 | Cakupan awal |
| AG-T22 | reports/ diabaikan Git. | Eksekusi aktual | Aturan root cocok pada laporan lama | PASS | git check-ignore | Cakupan awal |
| AG-T23 | Tidak terdapat laporan mentah pada snapshot Git yang diusulkan. | Eksekusi aktual | 86 berkas snapshot tanpa laporan | PASS | Indeks terisolasi | Cakupan awal |
| AG-T24 | Ringkasan validasi P04-01 tersedia. | Tinjauan statis | 21 kriteria, 19 lulus dan dua kegagalan awal | PASS | 19 PASS, 2 FAIL | Cakupan awal |
| AG-T25 | Ringkasan validasi P04-01A tersedia. | Tinjauan statis | 37 lulus, 4 lingkungan historis | PASS | 37 PASS | Cakupan awal |
| AG-T26 | Ringkasan validasi P04-02 tersedia. | Tinjauan statis | 15 lulus sebelum publikasi dan 16 sesudahnya | PASS | RD-T14 terverifikasi | Cakupan awal |
| AG-T27 | Ringkasan publik lolos pemeriksaan informasi sensitif. | Eksekusi aktual | Enam dokumen tersanitasi tanpa temuan pola privat | PASS | Pindai teks dan tautan | Pola terbatas |
| AG-T28 | Tidak ada perubahan source code atau dependency. | Eksekusi aktual | Hash seluruh berkas lama selain .gitignore dan laporan tetap | PASS | Perbandingan hash | Cakupan awal |
| AG-T29 | Regression testing dan clean checkout berhasil. | Eksekusi aktual | 5/5, HTTP 200, mock ready, konsol bersih | PASS | 2 unit, 2 integrasi, 1 E2E | Mock lokal |
| AG-T30 | Bukti implementasi dan matriks ketertelusuran lengkap. | Tinjauan statis | 116 ID unik dan 30 hasil tercatat | PASS | 116 ID unik | Cakupan awal |
