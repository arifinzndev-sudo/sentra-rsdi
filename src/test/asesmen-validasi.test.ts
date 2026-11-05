import { describe, expect, it } from "vitest";

import { PESERTA_DAFTAR_DEMO } from "@/data/demo";
import {
  asesmenFormValuesKosong,
  cariDuplikatPendaftaran,
  kelengkapanAsesmen,
  normalisasiWa,
  TEKS_TIDAK_TAHU_OBAT,
  tampilkanDaftarObat,
  tampilkanFotoLuka,
  validasiKelompok,
  waValid,
  type AsesmenFormValues,
  type StatusUnggahan,
} from "@/lib/asesmen";

const UNGGAHAN_PENUH: StatusUnggahan = { fotoLuka: false, gdp: true, gd2j: true, gds: true };

function nilaiLengkap(): AsesmenFormValues {
  return {
    ...asesmenFormValuesKosong(),
    namaKtp: "Simulasi Peserta Baru",
    wa: "0812-9999-8888",
    jenisKelamin: "Perempuan",
    alamat: "Jl. Simulasi No. 1, Bandung",
    beratKg: "60",
    tinggiCm: "160",
    tdSistolik: "120",
    tdDiastolik: "80",
  };
}

describe("Pencegahan duplikasi pendaftaran", () => {
  it("menormalkan nomor WhatsApp lintas format (+62, 62, dan 0)", () => {
    expect(normalisasiWa("+62 812-0000-0101")).toBe("081200000101");
    expect(normalisasiWa("62812 0000 0101")).toBe("081200000101");
    expect(normalisasiWa("0812-0000-0101")).toBe("081200000101");
    expect(waValid("0812-0000-0101")).toBe(true);
    expect(waValid("123")).toBe(false);
  });

  it("mendeteksi duplikat lewat nomor WhatsApp walau formatnya berbeda", () => {
    const hasil = cariDuplikatPendaftaran(
      { namaKtp: "Nama Lain Sama Sekali", wa: "+62 812-0000-0101" },
      PESERTA_DAFTAR_DEMO,
    );
    expect(hasil).toHaveLength(1);
    expect(hasil[0]!.peserta.id).toBe("PST-BDG-0001");
    expect(hasil[0]!.alasan).toBe("Nomor WhatsApp sama");
  });

  it("mendeteksi duplikat lewat nama KTP + tanggal lahir yang sama", () => {
    const hasil = cariDuplikatPendaftaran(
      { namaKtp: "siti nurhaliza", wa: "0857-1111-2222", tglLahir: "1978-03-14" },
      PESERTA_DAFTAR_DEMO,
    );
    expect(hasil).toHaveLength(1);
    expect(hasil[0]!.alasan).toBe("Nama KTP + tanggal lahir sama");
  });

  it("tidak menganggap nama saja sebagai identitas duplikat", () => {
    const hasil = cariDuplikatPendaftaran(
      { namaKtp: "Siti Nurhaliza", wa: "0857-1111-2222", tglLahir: "1990-01-01" },
      PESERTA_DAFTAR_DEMO,
    );
    expect(hasil).toHaveLength(0);
  });
});

describe("Validasi kelompok formulir asesmen", () => {
  it("kelompok 1 menandai field wajib yang kosong", () => {
    const errors = validasiKelompok(1, asesmenFormValuesKosong(), UNGGAHAN_PENUH);
    expect(Object.keys(errors)).toEqual(expect.arrayContaining(["namaKtp", "wa", "jenisKelamin", "alamat"]));
  });

  it("kelompok 2 menolak tekanan darah sistolik yang tidak lebih besar dari diastolik", () => {
    const values = { ...nilaiLengkap(), tdSistolik: "80", tdDiastolik: "120" };
    const errors = validasiKelompok(2, values, UNGGAHAN_PENUH);
    expect(errors['tekananDarah']).toBeDefined();
  });

  it("kelengkapan penuh menghasilkan daftar kosong sehingga formulir bisa dikirim", () => {
    expect(kelengkapanAsesmen(nilaiLengkap(), UNGGAHAN_PENUH)).toEqual([]);
  });

  it("kelengkapan menandai ketiga foto gula darah yang wajib", () => {
    const kurang = kelengkapanAsesmen(nilaiLengkap(), { fotoLuka: false, gdp: false, gd2j: false, gds: false });
    expect(kurang.some((k) => k.includes("Foto GDP"))).toBe(true);
    expect(kurang.some((k) => k.includes("2 Jam PP"))).toBe(true);
    expect(kurang.some((k) => k.includes("Sewaktu"))).toBe(true);
  });
});

describe("Pertanyaan bersyarat kelompok 3", () => {
  it("foto luka (17) wajib hanya bila luka dijawab Ya, dan tidak tampil bila Tidak", () => {
    expect(tampilkanFotoLuka({ ...asesmenFormValuesKosong(), lukaSaatIni: "Ya" })).toBe(true);
    expect(tampilkanFotoLuka({ ...asesmenFormValuesKosong(), lukaSaatIni: "Tidak" })).toBe(false);

    const lukaYa = { ...nilaiLengkap(), lukaSaatIni: "Ya" };
    const kurang = kelengkapanAsesmen(lukaYa, { ...UNGGAHAN_PENUH, fotoLuka: false });
    expect(kurang).toContain("Kelompok 3 — Lampiran luka / daftar obat");

    const lengkap = kelengkapanAsesmen(lukaYa, { ...UNGGAHAN_PENUH, fotoLuka: true });
    expect(lengkap).toEqual([]);
  });

  it("daftar obat (19) hanya tampil bila mengonsumsi obat, dan 'Tidak tahu nama obat' diterima", () => {
    expect(tampilkanDaftarObat({ ...asesmenFormValuesKosong(), konsumsiObat: "Ya" })).toBe(true);
    expect(tampilkanDaftarObat({ ...asesmenFormValuesKosong(), konsumsiObat: "Tidak" })).toBe(false);

    const tanpaNama = { ...nilaiLengkap(), konsumsiObat: "Ya", daftarObat: "" };
    expect(validasiKelompok(3, tanpaNama, UNGGAHAN_PENUH)['daftarObat']).toBeDefined();

    const tidakTahu = { ...tanpaNama, daftarObat: TEKS_TIDAK_TAHU_OBAT };
    expect(validasiKelompok(3, tidakTahu, UNGGAHAN_PENUH)['daftarObat']).toBeUndefined();
  });
});
