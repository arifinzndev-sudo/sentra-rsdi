import { PESERTA_DAFTAR_DEMO, TARIF_DEMO, TENAGA_DEMO } from "@/data/demo";

export type JenisTenaga = "Advisor" | "Pendamping";
export type StatusPersetujuan = "Usulan" | "Menunggu Persetujuan" | "Aktif" | "Nonaktif" | "Arsip";
export type JenisAktivitasTemplate =
  | "Konsultasi Online"
  | "Konsultasi Offline"
  | "Arahan Online"
  | "Chat Tindak Lanjut"
  | "Monitoring Harian"
  | "Pendampingan"
  | "Kelas Daring"
  | "Evaluasi Program";

export interface TenagaOperasional {
  id: string;
  nama: string;
  nomorWhatsApp?: string;
  email?: string;
  fotoProfil?: string;
  jenis: JenisTenaga;
  status: "Aktif" | "Nonaktif" | "Cuti";
  cabang: string;
  kompetensi: string[];
  layanan: string[];
  deskripsi: string;
  tanggalBergabung: string;
  catatanInternal: string;
  kewenanganTerverifikasi: boolean;
  ketersediaan: { hari: string; mulai: string; selesai: string }[];
  penugasan: { pesertaId: string; program: string; status: string }[];
}

const tenagaAwal = TENAGA_DEMO.filter(
  (tenaga) => tenaga.peran === "Advisor Diabetes" || tenaga.peran === "Pendamping Peserta",
);

export const TENAGA_OPERASIONAL: TenagaOperasional[] = tenagaAwal.map((tenaga, index) => {
  const jenis: JenisTenaga = tenaga.peran === "Advisor Diabetes" ? "Advisor" : "Pendamping";
  const peserta = PESERTA_DAFTAR_DEMO.filter((baris) =>
    jenis === "Advisor" ? baris.advisor === tenaga.nama : baris.pendamping === tenaga.nama,
  );
  return {
    id: tenaga.id,
    nama: tenaga.nama,
    nomorWhatsApp: undefined,
    email: undefined,
    fotoProfil: undefined,
    jenis,
    status: tenaga.status === "Cuti" ? "Cuti" : "Aktif",
    cabang: tenaga.cabang,
    kompetensi: ["Belum dikonfirmasi"],
    layanan: ["Belum ditetapkan"],
    deskripsi: "Profil simulasi; kompetensi dan layanan belum diverifikasi oleh RSDI.",
    tanggalBergabung: `202${index % 4}-0${(index % 8) + 1}-15`,
    catatanInternal: "",
    kewenanganTerverifikasi: false,
    ketersediaan: [
      { hari: "Senin", mulai: "09:00", selesai: "17:00" },
      { hari: "Selasa", mulai: "09:00", selesai: "17:00" },
      { hari: "Rabu", mulai: "09:00", selesai: "17:00" },
      { hari: "Kamis", mulai: "09:00", selesai: "17:00" },
      { hari: "Jumat", mulai: "09:00", selesai: "16:00" },
    ],
    penugasan: peserta.slice(0, 3).map((baris) => ({
      pesertaId: baris.id,
      program: baris.programAktif,
      status: baris.status,
    })),
  };
});

export interface ProgramOperasional {
  kode: string;
  nama: string;
  kategori: "Program" | "Program Intensif" | "Konsultasi" | "Edukasi" | "Kemitraan";
  tarifNormal: number | null;
  tarifPromo: number | null;
  metodePembayaran: string;
  durasi: string;
  status: StatusPersetujuan;
  keterangan: string;
  cabang: string[];
  mulaiBerlaku: string;
  riwayatTarif: { versi: string; normal: number | null; promo: number | null; status: string }[];
}

const programNames: Record<string, { kategori: ProgramOperasional["kategori"]; durasi: string; cabang: string[] }> = {
  DLC1: { kategori: "Program", durasi: "Dapat dikonfigurasi", cabang: ["Bandung", "Jakarta Utara"] },
  DLC2: { kategori: "Program", durasi: "Dapat dikonfigurasi", cabang: ["Bandung", "Jakarta Utara"] },
  DLI: { kategori: "Program Intensif", durasi: "3, 7, 14, atau 30 hari", cabang: ["Lokasi kegiatan"] },
  KOFF: { kategori: "Konsultasi", durasi: "Per pertemuan", cabang: ["Bandung", "Jakarta Utara"] },
  KONL: { kategori: "Konsultasi", durasi: "Per pertemuan", cabang: ["Online"] },
  SEM: { kategori: "Edukasi", durasi: "Per kegiatan", cabang: ["Belum ditetapkan"] },
  CORP: { kategori: "Kemitraan", durasi: "Sesuai proposal/kontrak", cabang: ["Sesuai kontrak"] },
};

export const PROGRAM_OPERASIONAL: ProgramOperasional[] = TARIF_DEMO.map((tarif) => {
  const detail = programNames[tarif.kode];
  return {
    kode: tarif.kode,
    nama: tarif.nama,
    kategori: detail?.kategori ?? "Program",
    tarifNormal: tarif.tarifNormal,
    tarifPromo: tarif.tarifPromo,
    metodePembayaran: tarif.metodeBayar,
    durasi: detail?.durasi ?? "Belum ditetapkan",
    status: "Usulan",
    keterangan:
      tarif.kode === "DLI"
        ? "Harga mulai usulan; lokasi dapat berupa cabang, hotel, atau lokasi kegiatan lain."
        : tarif.catatan,
    cabang: detail?.cabang ?? ["Belum ditetapkan"],
    mulaiBerlaku: "Menunggu persetujuan",
    riwayatTarif: [
      {
        versi: "Usulan awal",
        normal: tarif.tarifNormal,
        promo: tarif.tarifPromo,
        status: "Usulan — perlu dikonfirmasi",
      },
    ],
  };
});

export interface AktivitasTemplate {
  jenis: JenisAktivitasTemplate;
  kuota: number;
  frekuensi: string;
  durasiMenit: number | null;
  metode: "Online" | "Offline" | "Fleksibel";
  tenaga: "Advisor" | "Pendamping" | "Advisor dan Pendamping";
  wajib: boolean;
  termasukPaket: boolean;
  bisaJadwalUlang: boolean;
  status: "DRAFT";
}

export interface TemplateOperasional {
  id: string;
  programKode: string;
  nama: string;
  status: "DRAFT" | "Menunggu Persetujuan" | "Disetujui";
  keterangan: string;
  aktivitas: AktivitasTemplate[];
}

const TEMPLATE_POSTER_DRAFT: AktivitasTemplate[] = [
  { jenis: "Konsultasi Offline", kuota: 4, frekuensi: "Perlu disesuaikan", durasiMenit: 60, metode: "Offline", tenaga: "Advisor", wajib: true, termasukPaket: true, bisaJadwalUlang: true, status: "DRAFT" },
  { jenis: "Arahan Online", kuota: 26, frekuensi: "Perlu disesuaikan", durasiMenit: 30, metode: "Online", tenaga: "Advisor", wajib: true, termasukPaket: true, bisaJadwalUlang: true, status: "DRAFT" },
  { jenis: "Pendampingan", kuota: 30, frekuensi: "Hari pendampingan (bukan jumlah sesi)", durasiMenit: null, metode: "Fleksibel", tenaga: "Pendamping", wajib: true, termasukPaket: true, bisaJadwalUlang: false, status: "DRAFT" },
  { jenis: "Monitoring Harian", kuota: 30, frekuensi: "Harian selama durasi program", durasiMenit: null, metode: "Online", tenaga: "Pendamping", wajib: true, termasukPaket: true, bisaJadwalUlang: false, status: "DRAFT" },
  { jenis: "Kelas Daring", kuota: 1, frekuensi: "Satu kali dalam paket", durasiMenit: 60, metode: "Online", tenaga: "Advisor dan Pendamping", wajib: false, termasukPaket: true, bisaJadwalUlang: true, status: "DRAFT" },
];

export const TEMPLATE_OPERASIONAL: TemplateOperasional[] = [
  { id: "TPL-DLC1-DRAFT", programKode: "DLC1", nama: "Usulan template DLC1", status: "DRAFT", keterangan: "Contoh kuota dari poster RSDI; bukan ketentuan DLC1 dan belum disetujui.", aktivitas: TEMPLATE_POSTER_DRAFT.map((aktivitas) => ({ ...aktivitas })) },
  { id: "TPL-DLC2-DRAFT", programKode: "DLC2", nama: "Usulan template DLC2", status: "DRAFT", keterangan: "Contoh kuota dari poster RSDI; bukan ketentuan DLC2 dan belum disetujui.", aktivitas: TEMPLATE_POSTER_DRAFT.map((aktivitas) => ({ ...aktivitas })) },
  { id: "TPL-MINGGUAN-DRAFT", programKode: "DLC1", nama: "Rancangan mingguan", status: "DRAFT", keterangan: "Usulan 6 sesi online dan 1 sesi offline per minggu; menunggu persetujuan RSDI.", aktivitas: [
    { jenis: "Konsultasi Online", kuota: 6, frekuensi: "Per minggu", durasiMenit: 30, metode: "Online", tenaga: "Advisor", wajib: false, termasukPaket: false, bisaJadwalUlang: true, status: "DRAFT" },
    { jenis: "Konsultasi Offline", kuota: 1, frekuensi: "Per minggu", durasiMenit: 60, metode: "Offline", tenaga: "Advisor", wajib: false, termasukPaket: false, bisaJadwalUlang: true, status: "DRAFT" },
  ] },
];

export type StatusProgramPeserta = "Draft" | "Menunggu Konfirmasi" | "Aktif" | "Ditangguhkan" | "Selesai" | "Dibatalkan";
export type StatusPembayaranProgram = "Lunas" | "Belum Lunas" | "Cicilan" | "Menunggu Verifikasi";

export interface SnapshotTarif {
  versi: string;
  normal: number | null;
  promo: number | null;
  metodePembayaran: string;
}

export interface KepesertaanProgram {
  id: string;
  pesertaId: string;
  namaPeserta: string;
  programKode: string;
  programNama: string;
  snapshotTarif: SnapshotTarif;
  tanggalMulai: string;
  tanggalBerakhir: string;
  advisorId: string;
  pendampingId: string;
  status: StatusProgramPeserta;
  statusPembayaran: StatusPembayaranProgram;
  jadwalDisetujui: boolean;
  catatan: string;
}

export const KEPESERTAAN_PROGRAM_DEMO: KepesertaanProgram[] = [
  { id: "KP-2026-001", pesertaId: "PST-BDG-0001", namaPeserta: "Siti Nurhaliza", programKode: "DLC1", programNama: "Diabetes Lifestyle Coaching 1", snapshotTarif: { versi: "Snapshot simulasi 2026-10", normal: 6_000_000, promo: 4_800_000, metodePembayaran: "Lunas" }, tanggalMulai: "2026-10-05", tanggalBerakhir: "2026-12-05", advisorId: "SDM-01", pendampingId: "SDM-04", status: "Aktif", statusPembayaran: "Lunas", jadwalDisetujui: true, catatan: "Contoh historis; tarif di master tetap berstatus Usulan." },
  { id: "KP-2026-002", pesertaId: "PST-BDG-0002", namaPeserta: "Budi Santoso", programKode: "DLI", programNama: "Diabetes Lifestyle Immersion", snapshotTarif: { versi: "Snapshot simulasi 2026-10", normal: 7_500_000, promo: null, metodePembayaran: "Cicilan" }, tanggalMulai: "2026-10-12", tanggalBerakhir: "2026-10-19", advisorId: "SDM-02", pendampingId: "SDM-05", status: "Aktif", statusPembayaran: "Cicilan", jadwalDisetujui: true, catatan: "Contoh kepesertaan simulasi." },
  { id: "KP-2026-003", pesertaId: "PST-BDG-0003", namaPeserta: "Ratna Dewi", programKode: "DLC2", programNama: "Diabetes Lifestyle Coaching 2", snapshotTarif: { versi: "Snapshot simulasi 2026-10", normal: 6_000_000, promo: 5_400_000, metodePembayaran: "Cicilan 4x" }, tanggalMulai: "2026-11-16", tanggalBerakhir: "2027-01-16", advisorId: "SDM-03", pendampingId: "SDM-04", status: "Menunggu Konfirmasi", statusPembayaran: "Menunggu Verifikasi", jadwalDisetujui: false, catatan: "Contoh; belum aktif." },
];

export interface SesiOperasional {
  id: string;
  tanggal: string;
  mulai: string;
  selesai: string;
  jenis: JenisAktivitasTemplate;
  pesertaId: string;
  namaPeserta: string;
  tenagaIds: string[];
  lokasi: string;
  metode: "Online" | "Offline";
  platform?: string;
  statusJadwal: "Rancangan" | "Menunggu Konfirmasi" | "Disetujui" | "Dijadwalkan Ulang" | "Dibatalkan";
  statusSesi: "Belum Dimulai" | "Berlangsung" | "Terlaksana" | "Tidak Hadir";
  alasanPerubahan?: string;
}

export const SESI_OPERASIONAL_DEMO: SesiOperasional[] = [
  { id: "SES-001", tanggal: "2026-11-10", mulai: "09:00", selesai: "10:00", jenis: "Konsultasi Online", pesertaId: "PST-BDG-0001", namaPeserta: "Siti Nurhaliza", tenagaIds: ["SDM-01"], lokasi: "Online", metode: "Online", platform: "Google Meet (simulasi)", statusJadwal: "Disetujui", statusSesi: "Belum Dimulai" },
  { id: "SES-002", tanggal: "2026-11-10", mulai: "10:00", selesai: "11:00", jenis: "Konsultasi Offline", pesertaId: "PST-BDG-0002", namaPeserta: "Budi Santoso", tenagaIds: ["SDM-04"], lokasi: "Cabang Bandung — Ruang Simulasi 1", metode: "Offline", statusJadwal: "Menunggu Konfirmasi", statusSesi: "Belum Dimulai" },
  { id: "SES-003", tanggal: "2026-11-11", mulai: "13:00", selesai: "14:00", jenis: "Evaluasi Program", pesertaId: "PST-BDG-0003", namaPeserta: "Ratna Dewi", tenagaIds: ["SDM-03", "SDM-04"], lokasi: "Online", metode: "Online", platform: "Zoom (simulasi)", statusJadwal: "Disetujui", statusSesi: "Belum Dimulai" },
  { id: "SES-004", tanggal: "2026-11-12", mulai: "15:00", selesai: "16:00", jenis: "Pendampingan", pesertaId: "PST-JKT-0004", namaPeserta: "Agus Wijaya", tenagaIds: ["SDM-04"], lokasi: "Online", metode: "Online", platform: "Google Meet (simulasi)", statusJadwal: "Dijadwalkan Ulang", statusSesi: "Belum Dimulai", alasanPerubahan: "Contoh perubahan jadwal simulasi." },
  { id: "SES-005", tanggal: "2026-11-13", mulai: "10:00", selesai: "11:00", jenis: "Kelas Daring", pesertaId: "PST-BDG-0005", namaPeserta: "Maya Kusumaningrum", tenagaIds: ["SDM-01", "SDM-05"], lokasi: "Online", metode: "Online", platform: "Zoom (simulasi)", statusJadwal: "Rancangan", statusSesi: "Belum Dimulai" },
];

export interface LokasiKegiatanDli {
  id: string;
  nama: string;
  jenis: "Hotel" | "Tempat kegiatan" | "Cabang";
  alamat: string;
  kapasitas: number | null;
  status: "Tersedia" | "Perlu Konfirmasi" | "Nonaktif";
}

export const LOKASI_DLI_DEMO: LokasiKegiatanDli[] = [
  { id: "DLI-LOC-01", nama: "Hotel Simulasi Bandung", jenis: "Hotel", alamat: "Alamat belum ditetapkan", kapasitas: null, status: "Perlu Konfirmasi" },
  { id: "DLI-LOC-02", nama: "Lokasi Kegiatan Simulasi", jenis: "Tempat kegiatan", alamat: "Alamat belum ditetapkan", kapasitas: null, status: "Perlu Konfirmasi" },
];

export interface KegiatanDliDemo {
  id: string;
  nama: string;
  tanggal: string;
  mulai: string;
  selesai: string;
  lokasiId: string;
  pesertaId: string;
  penanggungJawabId: string;
  status: "Rancangan" | "Menunggu Konfirmasi" | "Terjadwal" | "Terlaksana" | "Dijadwalkan Ulang";
  deskripsi: string;
}

export const KEGIATAN_DLI_DEMO: KegiatanDliDemo[] = [
  { id: "DLI-AKT-01", nama: "Orientasi kegiatan intensif", tanggal: "2026-11-16", mulai: "09:00", selesai: "10:00", lokasiId: "DLI-LOC-01", pesertaId: "PST-BDG-0002", penanggungJawabId: "SDM-05", status: "Rancangan", deskripsi: "Contoh agenda DLI; lokasi dan kegiatan menunggu konfirmasi." },
  { id: "DLI-AKT-02", nama: "Sesi evaluasi harian", tanggal: "2026-11-16", mulai: "15:00", selesai: "15:30", lokasiId: "DLI-LOC-01", pesertaId: "PST-BDG-0002", penanggungJawabId: "SDM-02", status: "Menunggu Konfirmasi", deskripsi: "Contoh kegiatan terpisah dari status program dan pembayaran." },
];