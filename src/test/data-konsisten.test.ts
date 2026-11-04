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

  // Aturan "angka demo konsisten" untuk modul Peserta & Asesmen Awal (Tahap 2).
  it("asesmenBelumLengkap sama dengan peserta yang asesmennya belum selesai", () => {
    const belumLengkap = PESERTA_DAFTAR_DEMO.filter(
      (p) => p.statusAsesmen !== "Terverifikasi" && p.statusAsesmen !== "Menunggu Verifikasi",
    ).length;
    expect(RINGKASAN_DASHBOARD.asesmenBelumLengkap).toBe(belumLengkap);
    expect(ASESMEN_BELUM_LENGKAP).toBe(belumLengkap);
  });

  it("nomor peserta unik dan nomor WhatsApp tidak bertumpuk antar peserta", () => {
    const ids = new Set(PESERTA_DAFTAR_DEMO.map((p) => p.id));
    const wa = new Set(PESERTA_DAFTAR_DEMO.map((p) => p.wa));
    expect(ids.size).toBe(PESERTA_DAFTAR_DEMO.length);
    expect(wa.size).toBe(PESERTA_DAFTAR_DEMO.length);
  });
});
