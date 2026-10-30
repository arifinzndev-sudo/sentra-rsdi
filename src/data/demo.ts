/**
 * Data demo sintetis untuk Tahap 1 (layout, dashboard, halaman placeholder).
 * Semua nama peserta adalah fiktif. Nama tenaga memakai contoh struktur
 * operasional dari manajemen, tanpa data kontak pribadi.
 * Data ini bukan data kesehatan nyata dan bukan keputusan bisnis final.
 */

export type StatusPeserta = "Aktif" | "Asesmen" | "Menunggu" | "Selesai";
export type StatusPembayaran = "Lunas" | "Belum Lunas" | "Cicilan" | "Menunggu Verifikasi";
export type StatusSesi = "Terjadwal" | "Berlangsung" | "Terlaksana" | "Dijadwalkan Ulang" | "Dibatalkan";

export interface PesertaDemo {
  id: string;
  nama: string;
  usia: number;
  cabang: string;
  program: string;
  status: StatusPeserta;
  pembayaran: StatusPembayaran;
  advisor: string;
  pendamping: string;
  progres: number;
  bergabung: string;
}

export const PESERTA_DEMO: PesertaDemo[] = [
  {
    id: "PST-BDG-0001",
    nama: "Siti Nurhaliza",
    usia: 48,
    cabang: "Bandung",
    program: "DLC 1 — Diabetes Lifestyle Coaching",
    status: "Aktif",
    pembayaran: "Lunas",
    advisor: "Eko Yudho Tamtomo",
    pendamping: "Victoria Mery",
    progres: 65,
    bergabung: "2026-10-05",
  },
  {
    id: "PST-BDG-0002",
    nama: "Budi Santoso",
    usia: 55,
    cabang: "Bandung",
    program: "DLI — Diabetes Lifestyle Immersion",
    status: "Aktif",
    pembayaran: "Cicilan",
    advisor: "Arifin Sobari",
    pendamping: "Abidah Assolihat",
    progres: 40,
    bergabung: "2026-10-12",
  },
  {
    id: "PST-BDG-0003",
    nama: "Ratna Dewi",
    usia: 41,
    cabang: "Bandung",
    program: "DLC 2 — Diabetes Lifestyle Coaching",
    status: "Asesmen",
    pembayaran: "Menunggu Verifikasi",
    advisor: "Mulyahadi Kusumah",
    pendamping: "Victoria Mery",
    progres: 10,
    bergabung: "2026-10-21",
  },
  {
    id: "PST-JKT-0004",
    nama: "Agus Wijaya",
    usia: 60,
    cabang: "Jakarta Utara",
    program: "Konsultasi Online",
    status: "Aktif",
    pembayaran: "Lunas",
    advisor: "Arifin Sobari",
    pendamping: "—",
    progres: 25,
    bergabung: "2026-09-28",
  },
  {
    id: "PST-BDG-0005",
    nama: "Maya Kusumaningrum",
    usia: 37,
    cabang: "Bandung",
    program: "DLI — Diabetes Lifestyle Immersion",
    status: "Aktif",
    pembayaran: "Lunas",
    advisor: "Eko Yudho Tamtomo",
    pendamping: "Abidah Assolihat",
    progres: 80,
    bergabung: "2026-09-15",
  },
  {
    id: "PST-JKT-0006",
    nama: "Hendra Gunawan",
    usia: 52,
    cabang: "Jakarta Utara",
    program: "Konsultasi Offline",
    status: "Menunggu",
    pembayaran: "Belum Lunas",
    advisor: "—",
    pendamping: "—",
    progres: 0,
    bergabung: "2026-10-24",
  },
  {
    id: "PST-BDG-0007",
    nama: "Lilis Suryani",
    usia: 45,
    cabang: "Bandung",
    program: "DLC 1 — Diabetes Lifestyle Coaching",
    status: "Aktif",
    pembayaran: "Lunas",
    advisor: "Mulyahadi Kusumah",
    pendamping: "Victoria Mery",
    progres: 55,
    bergabung: "2026-10-02",
  },
  {
    id: "PST-BDG-0008",
    nama: "Darmawan Setiawan",
    usia: 63,
    cabang: "Bandung",
    program: "DLC 2 — Diabetes Lifestyle Coaching",
    status: "Selesai",
    pembayaran: "Lunas",
    advisor: "Arifin Sobari",
    pendamping: "Abidah Assolihat",
    progres: 100,
    bergabung: "2026-08-11",
  },
];

/** Master tarif — sumber: sheet "Tarif & Program" manajemen; semua masih berstatus Usulan. */
export interface TarifDemo {
  kode: string;
  nama: string;
  kategori: "Program" | "Konsultasi" | "Edukasi" | "Kemitraan";
  tarifNormal: number | null;
  tarifPromo: number | null;
  metodeBayar: string;
  status: "Usulan" | "Perlu Keputusan";
  catatan: string;
}

export const TARIF_DEMO: TarifDemo[] = [
  {
    kode: "DLC1",
    nama: "Diabetes Lifestyle Coaching 1",
    kategori: "Program",
    tarifNormal: 6_000_000,
    tarifPromo: 4_800_000,
    metodeBayar: "Lunas",
    status: "Usulan",
    catatan: "Diskon 20%; perlu konfirmasi sebelum diaktifkan",
  },
  {
    kode: "DLC2",
    nama: "Diabetes Lifestyle Coaching 2",
    kategori: "Program",
    tarifNormal: 6_000_000,
    tarifPromo: 5_400_000,
    metodeBayar: "Cicilan 4x",
    status: "Usulan",
    catatan: "Diskon 10%; perlu konfirmasi sebelum diaktifkan",
  },
  {
    kode: "DLI",
    nama: "Diabetes Lifestyle Immersion",
    kategori: "Program",
    tarifNormal: 7_500_000,
    tarifPromo: null,
    metodeBayar: "Lunas / Cicilan",
    status: "Usulan",
    catatan: "Paket 3, 7, 14, 30 hari; harga mulai dari",
  },
  {
    kode: "KOFF",
    nama: "Konsultasi Offline",
    kategori: "Konsultasi",
    tarifNormal: 300_000,
    tarifPromo: null,
    metodeBayar: "Per transaksi",
    status: "Usulan",
    catatan: "Tarif per pertemuan",
  },
  {
    kode: "KONL",
    nama: "Konsultasi Online",
    kategori: "Konsultasi",
    tarifNormal: 200_000,
    tarifPromo: null,
    metodeBayar: "Per transaksi",
    status: "Usulan",
    catatan: "Tarif per pertemuan",
  },
  {
    kode: "SEM",
    nama: "Seminar / Edukasi Umum",
    kategori: "Edukasi",
    tarifNormal: null,
    tarifPromo: null,
    metodeBayar: "Belum ditetapkan",
    status: "Perlu Keputusan",
    catatan: "Tarif belum ditetapkan",
  },
  {
    kode: "CORP",
    nama: "Corporate Wellness",
    kategori: "Kemitraan",
    tarifNormal: null,
    tarifPromo: null,
    metodeBayar: "Sesuai kontrak",
    status: "Perlu Keputusan",
    catatan: "Tarif berdasarkan proposal/kontrak",
  },
];

export interface TenagaDemo {
  id: string;
  nama: string;
  peran: "Advisor Diabetes" | "Pendamping Peserta" | "Kepala Operasional" | "Koordinator Cabang" | "Koordinator Pendampingan";
  cabang: string;
  status: "Aktif" | "Cuti";
  bebanSesi: number;
  kapasitasSesi: number;
}

export const TENAGA_DEMO: TenagaDemo[] = [
  { id: "SDM-01", nama: "Eko Yudho Tamtomo", peran: "Advisor Diabetes", cabang: "Bandung", status: "Aktif", bebanSesi: 14, kapasitasSesi: 20 },
  { id: "SDM-02", nama: "Arifin Sobari", peran: "Advisor Diabetes", cabang: "Bandung", status: "Aktif", bebanSesi: 11, kapasitasSesi: 20 },
  { id: "SDM-03", nama: "Mulyahadi Kusumah", peran: "Advisor Diabetes", cabang: "Bandung", status: "Aktif", bebanSesi: 8, kapasitasSesi: 16 },
  { id: "SDM-04", nama: "Victoria Mery", peran: "Pendamping Peserta", cabang: "Bandung", status: "Aktif", bebanSesi: 18, kapasitasSesi: 24 },
  { id: "SDM-05", nama: "Abidah Assolihat", peran: "Pendamping Peserta", cabang: "Bandung", status: "Aktif", bebanSesi: 16, kapasitasSesi: 24 },
  { id: "SDM-06", nama: "Fadli Amarullah", peran: "Kepala Operasional", cabang: "Bandung", status: "Aktif", bebanSesi: 0, kapasitasSesi: 0 },
  { id: "SDM-07", nama: "Ibnu Hidayat", peran: "Koordinator Cabang", cabang: "Bandung", status: "Aktif", bebanSesi: 0, kapasitasSesi: 0 },
  { id: "SDM-08", nama: "Angela Yuli", peran: "Koordinator Pendampingan", cabang: "Bandung", status: "Cuti", bebanSesi: 0, kapasitasSesi: 0 },
];

export interface AgendaSesi {
  jam: string;
  judul: string;
  jenis: "Online" | "Offline";
  tenaga: string;
  lokasi: string;
  status: StatusSesi;
  peserta: number;
}

export const AGENDA_HARI_INI: AgendaSesi[] = [
  { jam: "09.00", judul: "Konsultasi Online — Siti Nurhaliza", jenis: "Online", tenaga: "Eko Yudho Tamtomo", lokasi: "Zoom", status: "Terlaksana", peserta: 1 },
  { jam: "10.00", judul: "Sesi Coaching DLC1 (Kelompok A)", jenis: "Offline", tenaga: "Arifin Sobari", lokasi: "RSDI Bandung — Ruang Edukasi", status: "Berlangsung", peserta: 6 },
  { jam: "13.00", judul: "Konsultasi Gizi — Budi Santoso", jenis: "Offline", tenaga: "Tenaga Gizi", lokasi: "RSDI Bandung — Ruang Konsultasi 2", status: "Terjadwal", peserta: 1 },
  { jam: "15.00", judul: "Arahan Online DLI — Kelompok Immersion", jenis: "Online", tenaga: "Mulyahadi Kusumah", lokasi: "Zoom", status: "Terjadwal", peserta: 8 },
  { jam: "16.00", judul: "Konsultasi Offline — Agus Wijaya", jenis: "Offline", tenaga: "Eko Yudho Tamtomo", lokasi: "RSDI Bandung — Ruang Konsultasi 1", status: "Dijadwalkan Ulang", peserta: 1 },
];

export interface TugasOperasional {
  id: string;
  judul: string;
  kategori: "Pendaftaran" | "Verifikasi" | "Penugasan" | "Pembayaran" | "Tindak Lanjut";
  prioritas: "Tinggi" | "Sedang" | "Rendah";
  tenggat: string;
  selesai: boolean;
}

export const TUGAS_HARI_INI: TugasOperasional[] = [
  { id: "T1", judul: "Verifikasi pembayaran DLC2 — Ratna Dewi", kategori: "Verifikasi", prioritas: "Tinggi", tenggat: "Hari ini", selesai: false },
  { id: "T2", judul: "Lengkapi asesmen awal — Ratna Dewi", kategori: "Pendaftaran", prioritas: "Tinggi", tenggat: "Hari ini", selesai: false },
  { id: "T3", judul: "Tugaskan Advisor — Hendra Gunawan", kategori: "Penugasan", prioritas: "Tinggi", tenggat: "Hari ini", selesai: false },
  { id: "T4", judul: "Tindak lanjut sesi dijadwalkan ulang — Agus Wijaya", kategori: "Tindak Lanjut", prioritas: "Sedang", tenggat: "Besok", selesai: false },
  { id: "T5", judul: "Sahkan tarif promo DLC1 (menunggu manajemen)", kategori: "Pembayaran", prioritas: "Sedang", tenggat: "27 Okt", selesai: false },
  { id: "T6", judul: "Konfirmasi alamat & PIC cabang Jakarta Utara", kategori: "Pendaftaran", prioritas: "Rendah", tenggat: "30 Okt", selesai: false },
  { id: "T7", judul: "Kirim hasil lab ke Advisor — Budi Santoso", kategori: "Tindak Lanjut", prioritas: "Tinggi", tenggat: "28 Okt (terlambat)", selesai: false },
  { id: "T8", judul: "Jadwalkan ulang konsultasi gizi — Maya Kusumaningrum", kategori: "Tindak Lanjut", prioritas: "Tinggi", tenggat: "29 Okt (terlambat)", selesai: false },
];

/** Pendaftaran peserta baru per bulan (demo). */
export const PENDAFTARAN_BULANAN = [
  { bulan: "Mei", peserta: 4 },
  { bulan: "Jun", peserta: 7 },
  { bulan: "Jul", peserta: 5 },
  { bulan: "Agu", peserta: 9 },
  { bulan: "Sep", peserta: 12 },
  { bulan: "Okt", peserta: 16 },
];

/** Komposisi status pembayaran tagihan aktif (demo). */
export const STATUS_PEMBAYARAN = [
  { label: "Lunas", nilai: 18, warna: "var(--color-success)" },
  { label: "Cicilan", nilai: 7, warna: "var(--color-info)" },
  { label: "Belum Lunas", nilai: 5, warna: "var(--color-warning)" },
  { label: "Menunggu Verifikasi", nilai: 3, warna: "var(--color-muted-foreground)" },
];

export interface TransaksiDemo {
  id: string;
  peserta: string;
  item: string;
  nilai: number;
  metode: "Lunas" | "Cicilan";
  status: StatusPembayaran;
  tanggal: string;
}

export const TRANSAKSI_DEMO: TransaksiDemo[] = [
  { id: "INV-2026-0141", peserta: "Siti Nurhaliza", item: "DLC1 (tarif promo 4.800.000)", nilai: 4_800_000, metode: "Lunas", status: "Lunas", tanggal: "2026-10-06" },
  { id: "INV-2026-0142", peserta: "Budi Santoso", item: "DLI angsuran 1 dari 4", nilai: 1_875_000, metode: "Cicilan", status: "Cicilan", tanggal: "2026-10-13" },
  { id: "INV-2026-0143", peserta: "Ratna Dewi", item: "DLC2 (tarif promo 5.400.000)", nilai: 5_400_000, metode: "Lunas", status: "Menunggu Verifikasi", tanggal: "2026-10-22" },
  { id: "INV-2026-0144", peserta: "Hendra Gunawan", item: "Konsultasi Offline", nilai: 300_000, metode: "Lunas", status: "Belum Lunas", tanggal: "2026-10-24" },
  { id: "INV-2026-0145", peserta: "Maya Kusumaningrum", item: "Paket Lab + Konsultasi Gizi", nilai: 850_000, metode: "Lunas", status: "Lunas", tanggal: "2026-10-20" },
];

export const CABANG_DEMO = [
  { kode: "CBG-BDG", nama: "Bandung", alamat: "Vila Bandung Indah, Blok E11 No.27, Cileunyi", pic: "Perlu konfirmasi", status: "Operasional (perlu konfirmasi)" },
  { kode: "CBG-JU", nama: "Jakarta Utara", alamat: "Perlu konfirmasi", pic: "Perlu konfirmasi", status: "Perlu konfirmasi" },
];

/** Ringkasan KPI dashboard (simulasi, konsisten dengan data demo lain di file ini). */
export const RINGKASAN_DASHBOARD = {
  totalPesertaTerdaftar: 46,
  pesertaProgramAktif: 12,
  asesmenBelumLengkap: 3,
  jadwalHariIni: 5,
  sesiMenungguKonfirmasi: 2,
  tugasBelumSelesai: 8,
  pesananBelumSelesai: 4,
  tagihanBelumLunas: 5,
  nilaiTagihanBelumLunas: 9_300_000,
};

/** Sesi yang menunggu konfirmasi Peserta/tenaga (simulasi). */
export const SESI_MENUNGGU_KONFIRMASI = [
  { id: "SK1", jam: "Kamis 10.00", judul: "Konsultasi Online", peserta: "Lilis Suryani", tenaga: "Eko Yudho Tamtomo", menunggu: "Konfirmasi Peserta" },
  { id: "SK2", jam: "Jumat 14.00", judul: "Sesi Coaching DLC2", peserta: "Ratna Dewi", tenaga: "Mulyahadi Kusumah", menunggu: "Konfirmasi Tenaga" },
];

/** Ketersediaan dan beban Advisor/Pendamping hari ini (simulasi). */
export interface JadwalTenagaHariIni {
  nama: string;
  peran: "Advisor Diabetes" | "Pendamping Peserta";
  sesiHariIni: number;
  sesiBerikutnya: string;
  status: "Sedang Sesi" | "Tersedia" | "Selesai";
}

export const JADWAL_TENAGA_HARI_INI: JadwalTenagaHariIni[] = [
  { nama: "Eko Yudho Tamtomo", peran: "Advisor Diabetes", sesiHariIni: 3, sesiBerikutnya: "16.00", status: "Sedang Sesi" },
  { nama: "Arifin Sobari", peran: "Advisor Diabetes", sesiHariIni: 2, sesiBerikutnya: "13.00", status: "Sedang Sesi" },
  { nama: "Mulyahadi Kusumah", peran: "Advisor Diabetes", sesiHariIni: 1, sesiBerikutnya: "15.00", status: "Tersedia" },
  { nama: "Victoria Mery", peran: "Pendamping Peserta", sesiHariIni: 4, sesiBerikutnya: "13.00", status: "Sedang Sesi" },
  { nama: "Abidah Assolihat", peran: "Pendamping Peserta", sesiHariIni: 3, sesiBerikutnya: "—", status: "Selesai" },
];

/** Peserta yang memerlukan tindak lanjut (simulasi). */
export interface PesertaTindakLanjut {
  id: string;
  nama: string;
  hal: string;
  kategori: "Asesmen" | "Pembayaran" | "Penugasan" | "Jadwal";
  prioritas: "Tinggi" | "Sedang";
  tenggat: string;
}

export const PESERTA_TINDAK_LANJUT: PesertaTindakLanjut[] = [
  { id: "PST-BDG-0003", nama: "Ratna Dewi", hal: "Asesmen awal belum lengkap & pembayaran menunggu verifikasi", kategori: "Asesmen", prioritas: "Tinggi", tenggat: "Hari ini" },
  { id: "PST-JKT-0006", nama: "Hendra Gunawan", hal: "Belum mendapat Advisor, tagihan belum lunas", kategori: "Penugasan", prioritas: "Tinggi", tenggat: "Hari ini" },
  { id: "PST-BDG-0002", nama: "Budi Santoso", hal: "Angsuran 2 dari 4 jatuh tempo 2 Nov", kategori: "Pembayaran", prioritas: "Sedang", tenggat: "2 Nov" },
  { id: "PST-JKT-0004", nama: "Agus Wijaya", hal: "Sesi 16.00 dijadwalkan ulang, perlu persetujuan jadwal baru", kategori: "Jadwal", prioritas: "Sedang", tenggat: "Besok" },
  { id: "PST-BDG-0005", nama: "Maya Kusumaningrum", hal: "Konsultasi gizi belum terjadwal setelah hasil lab", kategori: "Jadwal", prioritas: "Sedang", tenggat: "31 Okt" },
];

/** Ringkasan Program Peserta yang berjalan (simulasi). */
export interface RingkasanProgram {
  program: string;
  pesertaAktif: number;
  sesiTerlaksana: number;
  sesiTotal: number;
  status: "Berjalan" | "Menunggu Mulai";
}

export const RINGKASAN_PROGRAM: RingkasanProgram[] = [
  { program: "DLC 1 — Diabetes Lifestyle Coaching", pesertaAktif: 5, sesiTerlaksana: 18, sesiTotal: 24, status: "Berjalan" },
  { program: "DLC 2 — Diabetes Lifestyle Coaching", pesertaAktif: 3, sesiTerlaksana: 9, sesiTotal: 20, status: "Berjalan" },
  { program: "DLI — Diabetes Lifestyle Immersion", pesertaAktif: 2, sesiTerlaksana: 11, sesiTotal: 15, status: "Berjalan" },
  { program: "Konsultasi Online & Offline", pesertaAktif: 2, sesiTerlaksana: 14, sesiTotal: 20, status: "Berjalan" },
  { program: "DLI Angkatan November (paket 7 hari)", pesertaAktif: 0, sesiTerlaksana: 0, sesiTotal: 21, status: "Menunggu Mulai" },
];

/** Permintaan layanan penunjang (simulasi). */
export const PERMINTAAN_PENUNJANG = [
  { jenis: "Laboratorium", baru: 3, diproses: 2, keterangan: "2 hasil menunggu unggah", path: "/penunjang/laboratorium" as const },
  { jenis: "Diet & Konsultasi Gizi", baru: 2, diproses: 1, keterangan: "1 jadwal menunggu konfirmasi", path: "/penunjang/gizi" as const },
  { jenis: "Obat", baru: 4, diproses: 3, keterangan: "1 menunggu persetujuan tenaga", path: "/penunjang/obat" as const },
  { jenis: "Alat Kesehatan", baru: 1, diproses: 1, keterangan: "Stok glucometer cukup", path: "/penunjang/alkes" as const },
];

/** Aktivitas operasional terbaru (simulasi). */
export const AKTIVITAS_TERBARU = [
  { waktu: "10.42", pengguna: "Admin Sistem", aksi: "Memverifikasi pembayaran INV-2026-0145 (Lunas)", tipe: "Pembayaran" },
  { waktu: "10.15", pengguna: "Eko Yudho Tamtomo", aksi: "Menyelesaikan sesi Konsultasi Online — Siti Nurhaliza", tipe: "Sesi" },
  { waktu: "09.58", pengguna: "Koordinator Pendampingan", aksi: "Menugaskan Pendamping Abidah Assolihat ke DLC1 — Lilis Suryani", tipe: "Penugasan" },
  { waktu: "09.30", pengguna: "Petugas Lab", aksi: "Mengunggah hasil lab Budi Santoso", tipe: "Penunjang" },
  { waktu: "08.47", pengguna: "Admin Layanan", aksi: "Mendaftarkan Peserta baru Hendra Gunawan (Jakarta Utara)", tipe: "Pendaftaran" },
];

/** Peringatan jadwal bentrok (simulasi). */
export const JADWAL_BENTROK = [
  { jam: "15.00", judul: "Arahan Online DLI — Kelompok Immersion", tenaga: "Mulyahadi Kusumah", detail: "Bentrok dengan ketersediaan tenaga 15.00–16.00 yang dipakai konsultasi 1-on-1" },
  { jam: "10.00", judul: "Sesi Coaching DLC1 (Kelompok A)", tenaga: "Arifin Sobari", detail: "Ruang Edukasi terpakai sesi Kelas Daring pada rentang yang sama" },
];

/** Notifikasi demo pada topbar (simulasi). */
export const NOTIFIKASI_DEMO = [
  { id: "N1", judul: "Pembayaran menunggu verifikasi", detail: "INV-2026-0143 — Ratna Dewi (DLC2)", path: "/pesanan/pembayaran" as const, baru: true },
  { id: "N2", judul: "Hasil laboratorium tersedia", detail: "Budi Santoso — perlu ditinjau Advisor", path: "/penunjang/laboratorium" as const, baru: true },
  { id: "N3", judul: "Sesi dijadwalkan ulang", detail: "Agus Wijaya — Konsultasi Offline 16.00", path: "/jadwal/kehadiran" as const, baru: false },
  { id: "N4", judul: "Tarif promo DLC1 masih berstatus Usulan", detail: "Menunggu persetujuan manajemen", path: "/katalog/promo" as const, baru: false },
];
