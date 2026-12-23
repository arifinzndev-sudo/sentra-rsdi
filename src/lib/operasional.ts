import type {
  KepesertaanProgram,
  ProgramOperasional,
  SesiOperasional,
  SnapshotTarif,
} from "@/data/operasional";

export interface KonflikJadwal {
  sesiId: string;
  jenis: "Tenaga" | "Peserta" | "Lokasi";
  pesan: string;
}

function bertumpangTindih(mulaiA: string, selesaiA: string, mulaiB: string, selesaiB: string) {
  return mulaiA < selesaiB && mulaiB < selesaiA;
}

export function cekKonflikJadwal(
  kandidat: SesiOperasional,
  daftar: SesiOperasional[],
): KonflikJadwal[] {
  return daftar.flatMap((sesi) => {
    if (
      sesi.id === kandidat.id ||
      sesi.tanggal !== kandidat.tanggal ||
      sesi.statusJadwal === "Dibatalkan" ||
      !bertumpangTindih(kandidat.mulai, kandidat.selesai, sesi.mulai, sesi.selesai)
    ) {
      return [];
    }

    const konflik: KonflikJadwal[] = [];
    if (kandidat.pesertaId === sesi.pesertaId) {
      konflik.push({ sesiId: sesi.id, jenis: "Peserta", pesan: `${sesi.namaPeserta} sudah memiliki kegiatan ${sesi.mulai}–${sesi.selesai}.` });
    }
    const namaTenagaBertabrakan = kandidat.tenagaIds.some((id) => sesi.tenagaIds.includes(id));
    if (namaTenagaBertabrakan) {
      konflik.push({ sesiId: sesi.id, jenis: "Tenaga", pesan: `Tenaga yang sama sudah dijadwalkan ${sesi.mulai}–${sesi.selesai}.` });
    }
    if (kandidat.metode === "Offline" && sesi.metode === "Offline" && kandidat.lokasi === sesi.lokasi) {
      konflik.push({ sesiId: sesi.id, jenis: "Lokasi", pesan: `${kandidat.lokasi} sudah digunakan ${sesi.mulai}–${sesi.selesai}.` });
    }
    return konflik;
  });
}

export function buatSnapshotTarif(program: ProgramOperasional): SnapshotTarif {
  return {
    versi: `Snapshot ${program.kode} — ${program.status}`,
    normal: program.tarifNormal,
    promo: program.tarifPromo,
    metodePembayaran: program.metodePembayaran,
  };
}

export function bisaAktifkanKepesertaan(
  pendaftaran: Pick<KepesertaanProgram, "jadwalDisetujui" | "status" | "statusPembayaran">,
  program: Pick<ProgramOperasional, "status">,
  templateDisetujui: boolean,
  asesmenTerverifikasi: boolean,
): boolean {
  return (
    program.status === "Aktif" &&
    templateDisetujui &&
    asesmenTerverifikasi &&
    pendaftaran.jadwalDisetujui &&
    pendaftaran.status !== "Dibatalkan" &&
    pendaftaran.statusPembayaran !== "Belum Lunas" &&
    pendaftaran.statusPembayaran !== "Menunggu Verifikasi"
  );
}