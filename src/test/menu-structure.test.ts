import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { MENU_GROUPS } from "@/lib/menu";
import { getPageConfig } from "@/data/pages";
import { routeTree } from "@/routeTree.gen";

// Aturan istilah & struktur menu dari brief Sentra RSDI (Tahap 1).
describe("Menu dan istilah Sentra RSDI", () => {
  it("memiliki 13 grup menu sesuai struktur yang ditetapkan", () => {
    expect(MENU_GROUPS).toHaveLength(13);
    expect(MENU_GROUPS.map((g) => g.title)).toEqual([
      "Dashboard",
      "Peserta",
      "Program Peserta",
      "Jadwal Layanan",
      "Advisor & Pendamping",
      "Layanan Penunjang",
      "Materi Edukasi",
      "Katalog Layanan & Produk",
      "Pesanan & Pembayaran",
      "DLI & Kegiatan Intensif",
      "Monitoring & Tindak Lanjut",
      "Laporan",
      "Pengaturan",
    ]);
  });

  it("tidak memakai istilah 'Pasien' pada menu dan konfigurasi halaman", () => {
    for (const group of MENU_GROUPS) {
      expect(`${group.title} ${group.items.map((i) => i.title).join(" ")}`).not.toMatch(/pasien/i);
    }
    for (const group of MENU_GROUPS) {
      for (const item of group.items) {
        const config = getPageConfig(item.path);
        expect(`${config.title} ${config.description} ${config.features.join(" ")}`).not.toMatch(
          /pasien/i,
        );
      }
    }
  });

  it("setiap path menu memiliki halaman yang cocok, bukan fallback not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    for (const group of MENU_GROUPS) {
      for (const item of group.items) {
        const matches = router.matchRoutes(item.path);
        expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
      }
    }
  });
});
