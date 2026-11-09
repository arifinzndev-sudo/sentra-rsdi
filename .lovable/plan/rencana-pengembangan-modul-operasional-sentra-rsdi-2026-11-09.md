# Rencana Pengembangan Modul Operasional Sentra RSDI

## Cakupan
Lanjutkan proyek saat ini tanpa mengubah stack atau merusak modul Peserta/Asesmen. Karena backend belum terhubung, fitur baru memakai data simulasi sintetis dan interaksi peramban yang diberi label jelas.

## Yang dibangun
1. **Advisor & Pendamping** — daftar terpisah, profil/detail, pencarian/filter, penugasan, serta kalender ketersediaan dengan jam kerja dan waktu tidak tersedia.
2. **Program & tarif** — master tujuh program usulan dengan harga/ketentuan sesuai brief, status persetujuan, snapshot tarif pada kepesertaan, dan template aktivitas yang membedakan konsultasi, arahan, chat, monitoring, pendampingan, kelas, serta evaluasi. Kuota poster dan rancangan mingguan tetap DRAFT.
3. **Pendaftaran & generator** — alur memilih Peserta/program/tenaga/tanggal, meninjau kuota serta rancangan jadwal, memeriksa konflik, mengubah rancangan, lalu meminta persetujuan sebelum aktivasi.
4. **Kalender & sesi** — kalender operasional, daftar/detail sesi, status pelaksanaan, lokasi/platform, dan alasan perubahan jadwal.
5. **DLI** — master lokasi kegiatan terpisah dari cabang, pilihan durasi 3/7/14/30 hari, agenda harian, dan rekap kegiatan.

## Pendekatan teknis
- Tambahkan model dan aturan data demo terpusat; gunakan komponen, status, format IDR, menu, dan metadata yang sudah ada.
- Setiap halaman baru mendapat rute/menu/config/head metadata yang saling cocok.
- Gunakan pola reusable tabel/form/modal/konfirmasi. Aksi prototipe mengubah state lokal, tanpa mengaku menyimpan permanen atau mengirim notifikasi nyata.
- Pertahankan tarif sebagai Usulan sampai persetujuan; pisahkan status program dari status pembayaran; jadwal hasil generator bukan jadwal final sampai disetujui admin.
- Tambahkan tes untuk aturan tarif, template draft, status program/pembayaran, dan pemeriksaan benturan yang dapat diuji secara lokal.

## Pemeriksaan
Jalankan tes terkait dan verifikasi rute utama serta alur pendaftaran → rancangan jadwal → persetujuan di peramban. Catat batasan simulasi dan bagian yang belum tersedia.
