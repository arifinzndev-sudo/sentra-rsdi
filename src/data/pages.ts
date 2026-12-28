/**
 * Konfigurasi konten setiap halaman admin.
 * pageKey = path rute. Dipakai oleh head() rute dan PlaceholderPage.
 */
export interface PageConfig {
  title: string;
  description: string;
  /** Daftar kemampuan yang akan dibangun pada modul ini. */
  features: string[];
  /** Kumpulan data demo sintetis yang ditampilkan sebagai pratinjau. */
  demo?: "peserta" | "tarif" | "tenaga" | "agenda" | "transaksi" | "cabang";
}

const PAGE_CONFIGS: Record<string, PageConfig> = {
  "/peserta/daftar": {
    title: "Daftar Peserta",
    description:
      "Rekap seluruh Peserta terdaftar dengan nomor peserta sebagai identitas utama, lengkap dengan status asesmen dan penugasan tenaga.",
    features: [
      "Pencarian nama, nomor peserta, dan WhatsApp",
      "Filter status asesmen, status peserta, dan program",
      "Tambah peserta dengan pemeriksaan duplikasi WA & identitas",
      "Tautan ke Detail & Riwayat Peserta dan pengeditan terbatas",
    ],
    demo: "peserta",
  },
  "/peserta/pendaftaran": {
    title: "Pendaftaran Peserta",
    description:
      "Formulir penerimaan Peserta baru: data diri, kontak darurat, persetujuan layanan, dan pemilihan program awal.",
    features: [
      "Formulir bertahap dengan validasi",
      "Konfirmasi tindakan penting sebelum simpan",
      "Nomor registrasi otomatis per cabang",
    ],
  },
  "/peserta/asesmen": {
    title: "Asesmen Awal Peserta",
    description:
      "Status asesmen awal setiap Peserta: Draft, Menunggu Verifikasi, Perlu Dilengkapi, dan Terverifikasi — tanpa diagnosis otomatis.",
    features: [
      "Rekap status asesmen seluruh Peserta",
      "Formulir asesmen bertahap dengan draft (peramban saat ini)",
      "Minta kelengkapan data kepada Peserta",
      "Peninjauan oleh tenaga berwenang sebelum Terverifikasi",
    ],
  },
  "/peserta/asesmen/formulir": {
    title: "Formulir Asesmen Awal",
    description:
      "Formulir bertahap: identitas & kontak, data fisik, riwayat diabetes, unggahan gula darah, dan ringkasan sebelum dikirim.",
    features: [
      "Validasi field wajib per kelompok",
      "Unggahan JPEG/PNG/WebP maks. 10 MB dengan pratinjau & penggantian",
      "Pertanyaan bersyarat: foto luka dan daftar obat",
      "Simpan draft dan ringkasan sebelum dikirim",
    ],
  },
  "/peserta/detail": {
    title: "Detail & Riwayat Peserta",
    description:
      "Profil lengkap Peserta dalam 8 tab: ringkasan, asesmen awal, dokumen, program, jadwal, layanan & pesanan, monitoring, dan riwayat perubahan.",
    features: [
      "8 tab data Peserta dengan akses sesuai kewenangan",
      "Status dokumen: Terverifikasi, Menunggu Verifikasi, Ditolak",
      "Riwayat perubahan setelah verifikasi tercatat",
    ],
  },
  "/peserta/dokumen": {
    title: "Dokumen Peserta",
    description:
      "Registri metadata dokumen Peserta: jenis, waktu unggah, pengunggah, status verifikasi, dan pembatasan akses per peran.",
    features: [
      "Unggah dengan validasi jenis dan ukuran file",
      "Hak akses dokumen dibatasi per peran",
      "Catatan siapa yang mengunggah dan status verifikasi",
    ],
  },
  "/program/aktif": {
    title: "Program Aktif",
    description:
      "Program Peserta yang sedang berjalan beserta status, periode, Advisor, dan Pendamping yang ditugaskan.",
    features: [
      "Status program terpisah dari status pembayaran",
      "Monitoring progres per Peserta",
      "Perubahan status tercatat pada audit log",
    ],
    demo: "peserta",
  },
  "/program/pendaftaran": {
    title: "Pendaftaran Program",
    description:
      "Pencatatan Peserta yang masuk ke sebuah program: pemilihan paket, tarif berlaku, jadwal mulai, dan penugasan tenaga.",
    features: [
      "Snapshot tarif dan ketentuan dari master program",
      "Snapshot tarif tersimpan historis saat transaksi",
      "Pemeriksaan konflik jadwal sebelum konfirmasi",
    ],
  },
  "/program/template": {
    title: "Template Program",
    description:
      "Master template sesi per program: urutan sesi, durasi, jenis (online/offline), dan kebutuhan tenaga.",
    features: [
      "Konfigurasi urutan dan durasi sesi",
      "Versi template dengan riwayat perubahan",
      "Generator jadwal berbasis template",
    ],
  },
  "/program/progres": {
    title: "Progres Program",
    description:
      "Pemantauan capaian sesi terlaksana versus rencana per Program Peserta, termasuk catatan tindak lanjut.",
    features: [
      "Persentase sesi terlaksana",
      "Penanda sesi tertunda dan jadwal ulang",
      "Catatan perkembangan dari Advisor/Pendamping",
    ],
  },
  "/jadwal/kalender": {
    title: "Kalender Layanan",
    description:
      "Kalender gabungan sesi online dan offline per cabang, tenaga, dan lokasi dengan penanda konflik jadwal.",
    features: [
      "Tampilan harian, mingguan, dan bulanan",
      "Filter per cabang, tenaga, dan lokasi",
      "Penandaan konflik waktu, tenaga, dan lokasi",
    ],
    demo: "agenda",
  },
  "/jadwal/generator": {
    title: "Generator Jadwal",
    description:
      "Pembuatan jadwal sesi otomatis dari template program dengan pemeriksaan ketersediaan tenaga dan lokasi.",
    features: [
      "Pembuatan seri sesi dari template",
      "Validasi konflik jadwal sebelum disimpan",
      "Penyesuaian manual per sesi",
    ],
  },
  "/jadwal/online": {
    title: "Sesi Online",
    description:
      "Pengelolaan sesi konsultasi daring: tautan meeting, status, dan catatan pelaksanaan.",
    features: [
      "Pembuatan tautan meeting per sesi",
      "Status sesi terpisah dari jadwal",
      "Kredensial meeting disimpan di sisi server",
    ],
    demo: "agenda",
  },
  "/jadwal/offline": {
    title: "Sesi Offline",
    description:
      "Pengelolaan sesi tatap muka di cabang: ruangan, kapasitas, kehadiran, dan jadwal ulang.",
    features: [
      "Manajemen ruangan dan kapasitas",
      "Pencatatan kehadiran Peserta dan tenaga",
      "Alur jadwal ulang dengan alasan",
    ],
    demo: "agenda",
  },
  "/jadwal/kehadiran": {
    title: "Kehadiran & Jadwal Ulang",
    description:
      "Pencatatan kehadiran sesi dan alur perubahan jadwal beserta riwayat alasannya.",
    features: [
      "Status hadir, tidak hadir, dan jadwal ulang",
      "Riwayat perubahan jadwal dapat ditelusuri",
      "Notifikasi ke Advisor dan Pendamping",
    ],
  },
  "/tenaga/data": {
    title: "Data Tenaga",
    description:
      "Data Advisor, Pendamping, dan tenaga penunjang beserta keahlian, cabang, dan status aktif.",
    features: [
      "Profil tenaga dan keahlian",
      "Status aktif dan masa akses akun",
      "Riwayat penugasan per tenaga",
    ],
    demo: "tenaga",
  },
  "/tenaga/advisor": {
    title: "Daftar Advisor",
    description: "Kelola profil, kompetensi, layanan, cabang, penugasan, dan status Advisor. Data simulasi; kewenangan layanan perlu diverifikasi.",
    features: ["Profil Advisor terpisah dari Pendamping", "Pencarian, filter, tambah, dan edit profil", "Riwayat penugasan dan ketersediaan"],
    demo: "tenaga",
  },
  "/tenaga/advisor/$id": {
    title: "Detail Advisor",
    description: "Profil, kompetensi, penugasan, dan ketersediaan Advisor. Data simulasi; kewenangan perlu dikonfirmasi.",
    features: ["Profil tenaga", "Riwayat penugasan", "Ketersediaan dan cuti"],
  },
  "/tenaga/pendamping": {
    title: "Daftar Pendamping",
    description: "Kelola Pendamping untuk pendampingan, monitoring, pengingat, arahan sesuai SOP, dan tindak lanjut. Data simulasi.",
    features: ["Profil Pendamping terpisah dari Advisor", "Pencarian, filter, tambah, dan edit profil", "Riwayat penugasan dan ketersediaan"],
    demo: "tenaga",
  },
  "/tenaga/pendamping/$id": {
    title: "Detail Pendamping",
    description: "Profil, penugasan, dan ketersediaan Pendamping. Data simulasi.",
    features: ["Profil tenaga", "Riwayat penugasan", "Ketersediaan dan cuti"],
  },
  "/tenaga/ketersediaan": {
    title: "Ketersediaan Tenaga",
    description:
      "Jadwal ketersediaan setiap Advisor dan Pendamping sebagai dasar penjadwalan sesi.",
    features: [
      "Ketersediaan mingguan dan pengecualian",
      "Dasar pemeriksaan konflik penjadwalan",
      "Ketersediaan per cabang",
    ],
  },
  "/katalog/program/$kode": {
    title: "Detail Program & Tarif",
    description: "Detail ketentuan, status persetujuan, versi tarif, dan riwayat perubahan program. Tarif usulan bukan harga aktif.",
    features: ["Detail program", "Riwayat versi tarif", "Status persetujuan"],
  },
  "/dli/lokasi": {
    title: "Lokasi Kegiatan DLI",
    description: "Master lokasi kegiatan intensif yang dipisahkan dari master cabang. Data simulasi; alamat dan kapasitas belum dikonfirmasi.",
    features: ["Lokasi hotel dan tempat kegiatan", "Status dan kapasitas", "Tambah dan edit lokasi simulasi"],
  },
  "/dli/kegiatan": {
    title: "Manajemen Kegiatan DLI",
    description: "Atur agenda harian DLI, lokasi, penanggung jawab, peserta, dan status kegiatan. Data simulasi.",
    features: ["Beberapa aktivitas per hari", "Penanggung jawab dan lokasi", "Rekap status kegiatan"],
  },
  "/tenaga/penugasan": {
    title: "Penugasan Tenaga",
    description:
      "Penugasan Advisor dan Pendamping ke Program Peserta dengan riwayat perubahan penugasan.",
    features: [
      "Penugasan per Program Peserta",
      "Batas beban kerja per tenaga",
      "Riwayat penugasan dapat ditelusuri",
    ],
  },
  "/penunjang/laboratorium": {
    title: "Pemeriksaan Laboratorium",
    description:
      "Pesanan dan hasil pemeriksaan laboratorium Peserta, terhubung dengan rencana program.",
    features: [
      "Katalog jenis pemeriksaan dan tarif",
      "Pencatatan hasil dengan akses terbatas",
      "Status pemeriksaan terpisah dari status pembayaran",
    ],
  },
  "/penunjang/gizi": {
    title: "Diet & Konsultasi Gizi",
    description:
      "Layanan konsultasi gizi dan rencana diet oleh tenaga gizi sesuai kewenangan.",
    features: [
      "Jadwal konsultasi gizi",
      "Rencana diet per Peserta",
      "Akses sesuai kewenangan tenaga gizi",
    ],
  },
  "/penunjang/obat": {
    title: "Obat",
    description:
      "Katalog obat dan penawaran layanan obat yang mengikuti kewenangan tenaga serta peraturan berlaku.",
    features: [
      "Katalog obat dengan status ketersediaan",
      "Penawaran hanya sesuai kewenangan tenaga",
      "Tanpa rekomendasi obat otomatis",
    ],
  },
  "/penunjang/alkes": {
    title: "Alat Kesehatan",
    description:
      "Katalog alat kesehatan dan inventori, termasuk stok dan status ketersediaan per cabang.",
    features: [
      "Katalog alat kesehatan",
      "Stok per cabang dan mutasi",
      "Perbedaan barang fisik dari layanan dan materi digital",
    ],
  },
  "/edukasi/katalog": {
    title: "Katalog Materi Edukasi",
    description:
      "Materi edukasi berbayar maupun gratis: artikel, video, dan modul pembelajaran untuk Peserta.",
    features: [
      "Katalog materi berbayar dan gratis",
      "Status tayang dan kategori",
      "Pelacakan akses Peserta",
    ],
  },
  "/edukasi/kategori": {
    title: "Kategori Materi",
    description:
      "Pengelompokan materi edukasi per tema, program terkait, dan target audiens.",
    features: [
      "Hierarki kategori materi",
      "Keterkaitan kategori dengan program",
      "Pengaturan urutan tampil",
    ],
  },
  "/edukasi/harga-akses": {
    title: "Harga & Akses Materi",
    description:
      "Pengaturan tarif materi berbayar dan aturan akses, termasuk akses bagian dari paket program.",
    features: [
      "Tarif materi dengan status usulan/aktif",
      "Aturan akses gratis, berbayar, atau paket",
      "Riwayat perubahan tarif",
    ],
  },
  "/katalog/program": {
    title: "Katalog Program",
    description:
      "Master program dan tarif dengan status persetujuan yang jelas. Seluruh harga awal masih usulan dan belum dapat dianggap aktif.",
    features: [
      "Tujuh program awal, detail dan riwayat versi tarif",
      "Harga normal dan promo tetap berstatus Usulan",
      "Status persetujuan dan cabang layanan",
    ],
    demo: "tarif",
  },
  "/katalog/konsultasi": {
    title: "Katalog Konsultasi",
    description:
      "Layanan konsultasi online dan offline beserta tarif per pertemuan dan ketentuan pelaksanaan.",
    features: [
      "Tarif konsultasi online dan offline",
      "Ketentuan durasi dan pembatalan",
      "Status tarif usulan/aktif",
    ],
    demo: "tarif",
  },
  "/katalog/penunjang": {
    title: "Katalog Layanan Penunjang",
    description:
      "Layanan penunjang yang dapat dipesan terpisah atau masuk paket, sesuai kebijakan yang berlaku.",
    features: [
      "Layanan laboratorium, gizi, obat, dan alkes",
      "Aturan masuk paket atau dipesan terpisah",
      "Status tarif dan ketersediaan",
    ],
  },
  "/katalog/produk": {
    title: "Katalog Produk & Materi",
    description:
      "Gabungan barang fisik (obat, alkes) dan materi digital dalam satu katalog penjualan.",
    features: [
      "Pembedaan jenis: layanan, barang fisik, materi digital",
      "Stok untuk barang fisik",
      "Harga dan status ketersediaan",
    ],
  },
  "/katalog/promo": {
    title: "Promo & Penawaran",
    description:
      "Promo, diskon, dan penawaran khusus dengan periode berlaku dan syarat penggunaan.",
    features: [
      "Periode berlaku dan kuota promo",
      "Syarat minimum dan pengecualian",
      "Status promo menunggu persetujuan",
    ],
  },
  "/pesanan/daftar": {
    title: "Pesanan",
    description:
      "Pesanan layanan, produk, dan materi yang dibuat Peserta, beserta status pesanan yang terpisah dari status pembayaran.",
    features: [
      "Status pesanan terpisah dari status pembayaran",
      "Pesanan dari program, layanan, dan produk",
      "Riwayat perubahan pesanan",
    ],
    demo: "transaksi",
  },
  "/pesanan/tagihan": {
    title: "Tagihan",
    description:
      "Tagihan per Peserta dengan rincian item, diskon, dan jatuh tempo, mengacu pada tarif snapshot saat transaksi.",
    features: [
      "Tagihan dengan snapshot tarif historis",
      "Status lunas, belum lunas, dan sebagian",
      "Pengiriman tagihan kepada Peserta",
    ],
    demo: "transaksi",
  },
  "/pesanan/pembayaran": {
    title: "Pembayaran",
    description:
      "Pencatatan penerimaan pembayaran per tagihan beserta metode, tanggal, dan verifikasi keuangan.",
    features: [
      "Verifikasi pembayaran oleh Petugas Keuangan",
      "Metode pembayaran dan referensi",
      "Selisih pembayaran ditandai",
    ],
    demo: "transaksi",
  },
  "/pesanan/cicilan": {
    title: "Cicilan",
    description:
      "Rencana dan status cicilan per tagihan mengikuti kebijakan cicilan yang disahkan manajemen.",
    features: [
      "Jadwal cicilan dan jatuh tempo",
      "Denda/keterlambatan sesuai kebijakan",
      "Status per angsuran",
    ],
    demo: "transaksi",
  },
  "/pesanan/refund": {
    title: "Refund",
    description:
      "Pengajuan dan persetujuan refund sesuai kebijakan tertulis yang masih perlu disahkan manajemen.",
    features: [
      "Alur pengajuan dan persetujuan berjenjang",
      "Perhitungan refund sesuai kebijakan",
      "Riwayat keputusan refund",
    ],
  },
  "/dli": {
    title: "DLI & Kegiatan Intensif",
    description:
      "Program intensif Diabetes Lifestyle Immersion: paket 3, 7, 14, dan 30 hari beserta pelaksanaannya.",
    features: [
      "Manajemen angkatan/kelompok intensif",
      "Jadwal kegiatan harian paket",
      "Evaluasi per Peserta",
    ],
  },
  "/monitoring": {
    title: "Monitoring & Tindak Lanjut",
    description:
      "Pemantauan kondisi dan kepatuhan Peserta, catatan Pendamping, serta daftar tindak lanjut yang terbuka.",
    features: [
      "Jurnal pendampingan per Peserta",
      "Daftar tindak lanjut dan eskalasi",
      "Catatan tidak mengubah terapi; eskalasi sesuai SOP",
    ],
  },
  "/laporan": {
    title: "Laporan Manajemen",
    description:
      "Laporan operasional dan keuangan per cabang maupun konsolidasi, dengan izin ekspor sesuai peran.",
    features: [
      "Laporan operasional dan keuangan",
      "Konsolidasi lintas cabang sesuai kewenangan",
      "Ekspor dibatasi sesuai matriks hak akses",
    ],
  },
  "/pengaturan/pengguna": {
    title: "Pengguna & Hak Akses",
    description:
      "Kelola akun pengguna internal beserta peran dan matriks hak akses lihat/tambah/ubah/hapus/ekspor.",
    features: [
      "Peran dan matriks hak akses",
      "Status akun dan masa akses",
      "Hak akses ditegakkan di backend, bukan hanya menu",
    ],
    demo: "tenaga",
  },
  "/pengaturan/cabang": {
    title: "Cabang & Lokasi",
    description:
      "Master cabang, lokasi layanan, ruangan, dan PIC setiap lokasi operasional.",
    features: [
      "Master cabang dan lokasi",
      "Ruangan dan kapasitas",
      "PIC dan kontak lokasi",
    ],
    demo: "cabang",
  },
  "/pengaturan/template-program": {
    title: "Template Program",
    description:
      "Kelola template program dan versi tarifnya sebagai master sebelum dijadwalkan ke Peserta.",
    features: [
      "Versi template dan tarif",
      "Status usulan harus disetujui sebelum aktif",
      "Riwayat perubahan template",
    ],
  },
  "/pengaturan/konfigurasi-jadwal": {
    title: "Konfigurasi Jadwal",
    description:
      "Aturan umum penjadwalan: jam operasional, hari kerja, durasi default, dan buffer antar sesi.",
    features: [
      "Jam operasional per cabang",
      "Durasi dan buffer sesi",
      "Aturan konflik jadwal",
    ],
  },
  "/pengaturan/konfigurasi-layanan": {
    title: "Konfigurasi Layanan",
    description:
      "Parameter layanan penunjang: kewenangan tenaga, syarat pemesanan, dan integrasi dengan program.",
    features: [
      "Kewenangan tenaga per layanan",
      "Syarat pemesanan layanan",
      "Aturan paket dan add-on",
    ],
  },
  "/pengaturan/audit": {
    title: "Audit Log",
    description:
      "Jejak audit perubahan data penting: siapa, kapan, data sebelum dan sesudah perubahan.",
    features: [
      "Jejak perubahan data penting",
      "Pencarian dan filter per pengguna",
      "Retensi log sesuai kebijakan",
    ],
  },
};

export function getPageConfig(path: string): PageConfig {
  return (
    PAGE_CONFIGS[path] ?? {
      title: "Halaman",
      description: "Modul ini sedang disiapkan.",
      features: [],
    }
  );
}
