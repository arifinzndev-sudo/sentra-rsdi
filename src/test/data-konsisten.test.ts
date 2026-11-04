import { describe, expect, it } from "vitest";

import {
  AGENDA_HARI_INI,
  ASESMEN_BELUM_LENGKAP,
  PESERTA_DAFTAR_DEMO,
  RINGKASAN_DASHBOARD,
  SESI_MENUNGGU_KONFIRMASI,
  STATUS_PEMBAYARAN,
  TUGAS_HARI_INI,
} from "@/data/demo";

// Aturan "semua angka memakai data demo yang konsisten" — KPI dashboard
// harus sama dengan sumber data demo yang ditampilkan di dashboard.
describe("Konsistensi data simulasi dashboard", () => {
  it("jadwalHariIni sama dengan jumlah agenda sesi hari ini", () => {
    expect(RINGKASAN_DASHBOARD.jadwalHariIni).toBe(AGENDA_HARI_INI.length);
  });

  it("sesiMenungguKonfirmasi sama dengan daftar sesi menunggu konfirmasi", () => {
    expect(RINGKASAN_DASHBOARD.sesiMenungguKonfirmasi).toBe(SESI_MENUNGGU_KONFIRMASI.length);
  });

  it("tugasBelumSelesai sama dengan jumlah tugas yang belum selesai", () => {
    expect(RINGKASAN_DASHBOARD.tugasBelumSelesai).toBe(TUGAS_HARI_INI.filter((t) => !t.selesai).length);
  });

  it("tagihanBelumLunas sama dengan komposisi status pembayaran", () => {
    const belumLunas = STATUS_PEMBAYARAN.find((s) => s.label === "Belum Lunas");
    expect(belumLunas).toBeDefined();
    expect(RINGKASAN_DASHBOARD.tagihanBelumLunas).toBe(belumLunas!.nilai);
  });
});
