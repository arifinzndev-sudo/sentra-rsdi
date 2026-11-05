/**
 * Validasi terpusat modul Peserta & Asesmen Awal (Tahap 2).
 * Aturan dari brief Sentra RSDI:
 * - Duplikasi dicek lewat nomor WhatsApp dan identitas (nama KTP + tanggal lahir);
 *   nama saja tidak cukup sebagai identitas.
 * - Nilai yang diisi sendiri oleh peserta tidak dianggap pengukuran tenaga
 *   yang telah diverifikasi (lihat SUMBER_DATA_OPTIONS).
 * - Modul ini tidak membuat diagnosis, ambang gula darah, atau aturan triase
 *   otomatis; tindak lanjut klinis dikonfigurasi setelah persetujuan
 *   penanggung jawab klinis RSDI.
 */

import type { PesertaDaftarDemo } from "@/data/demo";

export const GOL_DARAH_OPTIONS = ["A", "B", "AB", "O", "Tidak diketahui"];

/** Sumber data pengukuran — isian peserta sendiri tidak otomatis dianggap terverifikasi. */
export const SUMBER_DATA_OPTIONS = ["Diisi sendiri oleh peserta", "Diukur tenaga RSDI", "Dokumen lain"];
export const SUMBER_DATA_DEFAULT = "Diisi sendiri oleh peserta";

export const TEKS_TIDAK_TAHU_OBAT = "Tidak tahu nama obat";

export const JENIS_KELAMIN_OPTIONS = [
  { value: "Laki-laki", label: "Laki-laki" },
  { value: "Perempuan", label: "Perempuan" },
];

/** Normalisasi nomor WhatsApp: hanya digit, +62/62 diubah ke awalan 0. */
export function normalisasiWa(raw: string): string {
  let digits = raw.replace(/\D/g, "");
  if (digits.startsWith("62")) digits = `0${digits.slice(2)}`;
  return digits;
}

export function waValid(raw: string): boolean {
  const digits = normalisasiWa(raw);
  return digits.length >= 9 && digits.length <= 14 && digits.startsWith("0");
}

export interface InputDuplikat {
  namaKtp: string;
  wa: string;
  /** Opsional; dipakai bersama nama KTP untuk pemeriksaan identitas. */
  tglLahir?: string | undefined;
}

export interface HasilDuplikat {
  peserta: PesertaDaftarDemo;
  alasan: "Nomor WhatsApp sama" | "Nama KTP + tanggal lahir sama";
}

/**
 * Pemeriksaan duplikasi pendaftaran.
 * Cocok bila nomor WhatsApp sama, ATAU nama KTP + tanggal lahir sama.
 * Nama saja dengan WA dan tanggal lahir berbeda tidak dianggap duplikat.
 */
export function cariDuplikatPendaftaran(input: InputDuplikat, daftar: PesertaDaftarDemo[]): HasilDuplikat[] {
  const wa = normalisasiWa(input.wa);
  const nama = input.namaKtp.trim().toLowerCase();
  if (!wa && !nama) return [];
  const hasil: HasilDuplikat[] = [];
  for (const peserta of daftar) {
    if (wa && normalisasiWa(peserta.wa) === wa) {
      hasil.push({ peserta, alasan: "Nomor WhatsApp sama" });
      continue;
    }
    if (nama && peserta.namaKtp.trim().toLowerCase() === nama && input.tglLahir && peserta.tglLahir === input.tglLahir) {
      hasil.push({ peserta, alasan: "Nama KTP + tanggal lahir sama" });
    }
  }
  return hasil;
}

/** Nilai formulir asesmen (semua string agar nyaman diikat ke input). */
export interface AsesmenFormValues {
  // Kelompok 1 — identitas dan kontak
  namaKtp: string;
  wa: string;
  jenisKelamin: string;
  alamat: string;
  tempatLahir: string;
  tglLahir: string;
  pekerjaan: string;
  golDarah: string;
  // Kelompok 2 — data fisik dan pengukuran awal
  beratKg: string;
  tinggiCm: string;
  tdSistolik: string;
  tdDiastolik: string;
  waktuPengukuran: string;
  sumberData: string;
  // Kelompok 3 — riwayat diabetes dan kondisi saat ini
  tahunDiabetes: string;
  alatCekSendiri: string; // "Ya" | "Tidak" | ""
  vegetarian: string;
  keluhan: string;
  lukaSaatIni: string;
  konsumsiObat: string;
  daftarObat: string;
}

/** Status unggahan berkas (true = sudah ada berkas valid yang dipilih). */
export interface StatusUnggahan {
  fotoLuka: boolean;
  gdp: boolean;
  gd2j: boolean;
  gds: boolean;
}

export function asesmenFormValuesKosong(): AsesmenFormValues {
  return {
    namaKtp: "",
    wa: "",
    jenisKelamin: "",
    alamat: "",
    tempatLahir: "",
    tglLahir: "",
    pekerjaan: "",
    golDarah: "",
    beratKg: "",
    tinggiCm: "",
    tdSistolik: "",
    tdDiastolik: "",
    waktuPengukuran: "",
    sumberData: SUMBER_DATA_DEFAULT,
    tahunDiabetes: "",
    alatCekSendiri: "",
    vegetarian: "",
    keluhan: "",
    lukaSaatIni: "",
    konsumsiObat: "",
    daftarObat: "",
  };
}

/** Pertanyaan 17 (foto luka) hanya tampil bila pertanyaan 16 dijawab Ya. */
export function tampilkanFotoLuka(v: AsesmenFormValues): boolean {
  return v.lukaSaatIni === "Ya";
}

/** Pertanyaan 19 (daftar obat) hanya tampil bila pertanyaan 18 dijawab Ya. */
export function tampilkanDaftarObat(v: AsesmenFormValues): boolean {
  return v.konsumsiObat === "Ya";
}

function angkaDalam(raw: string, min: number, max: number): boolean {
  if (!raw.trim()) return false;
  const n = Number(raw.replace(",", "."));
  return Number.isFinite(n) && n >= min && n <= max;
}

/**
 * Validasi per kelompok untuk tombol "Lanjut".
 * step: 1..3 (kelompok 4 divalidasi lewat StatusUnggahan di kelengkapanAsesmen).
 */
export function validasiKelompok(
  step: 1 | 2 | 3,
  values: AsesmenFormValues,
  unggahan: StatusUnggahan,
): Record<string, string> {
  const errors: Record<string, string> = {};
  if (step === 1) {
    if (!values.namaKtp.trim()) errors['namaKtp'] = "Nama lengkap sesuai KTP wajib diisi.";
    if (!waValid(values.wa)) errors['wa'] = "Nomor WhatsApp aktif wajib diisi (format 08… atau +62…).";
    if (!values.jenisKelamin) errors['jenisKelamin'] = "Pilih jenis kelamin.";
    if (!values.alamat.trim()) errors['alamat'] = "Alamat domisili wajib diisi.";
  }
  if (step === 2) {
    if (!angkaDalam(values.beratKg, 1, 300)) errors['beratKg'] = "Berat badan wajib angka, satuan kg.";
    if (!angkaDalam(values.tinggiCm, 30, 250)) errors['tinggiCm'] = "Tinggi badan wajib angka, satuan cm.";
    if (!angkaDalam(values.tdSistolik, 50, 260) || !angkaDalam(values.tdDiastolik, 20, 180)) {
      errors['tekananDarah'] = "Tekanan darah wajib angka sistolik dan diastolik (mmHg).";
    } else if (Number(values.tdSistolik.replace(",", ".")) <= Number(values.tdDiastolik.replace(",", "."))) {
      errors['tekananDarah'] = "Sistolik harus lebih besar dari diastolik.";
    }
  }
  if (step === 3) {
    if (tampilkanFotoLuka(values) && !unggahan.fotoLuka) {
      errors['fotoLuka'] = "Foto luka terbaru wajib diunggah karena keluhan luka dijawab Ya.";
    }
    if (tampilkanDaftarObat(values) && !values.daftarObat.trim()) {
      errors['daftarObat'] = `Tuliskan obat/insulin yang digunakan, atau isi "${TEKS_TIDAK_TAHU_OBAT}".`;
    }
  }
  return errors;
}

/**
 * Kelengkapan untuk pengiriman final: daftar bagian yang belum terisi.
 * Formulir disepakati: tiga foto gula darah wajib; foto luka wajib bila ada
 * keluhan luka; data identitas dan pengukuran awal wajib.
 */
export function kelengkapanAsesmen(values: AsesmenFormValues, unggahan: StatusUnggahan): string[] {
  const kurang: string[] = [];
  if (Object.keys(validasiKelompok(1, values, unggahan)).length > 0) {
    kurang.push("Kelompok 1 — Identitas & Kontak");
  }
  if (Object.keys(validasiKelompok(2, values, unggahan)).length > 0) {
    kurang.push("Kelompok 2 — Data Fisik & Pengukuran Awal");
  }
  if (Object.keys(validasiKelompok(3, values, unggahan)).length > 0) {
    kurang.push("Kelompok 3 — Lampiran luka / daftar obat");
  }
  if (!unggahan.gdp) kurang.push("Kelompok 4 — Foto GDP (wajib)");
  if (!unggahan.gd2j) kurang.push("Kelompok 4 — Foto Gula Darah 2 Jam PP (wajib)");
  if (!unggahan.gds) kurang.push("Kelompok 4 — Foto Gula Darah Sewaktu (wajib)");
  return kurang;
}

/** Daftar opsi status asesmen yang dipakai di UI. */
export const STATUS_ASESMEN_OPTIONS = ["Draft", "Menunggu Verifikasi", "Perlu Dilengkapi", "Terverifikasi", "Belum Mulai"];
