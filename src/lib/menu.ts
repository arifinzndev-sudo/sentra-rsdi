import {
  Activity,
  BarChart3,
  BookOpen,
  CalendarDays,
  ClipboardList,
  FlaskConical,
  HeartPulse,
  LayoutDashboard,
  Receipt,
  Settings,
  ShoppingBag,
  UserRoundCheck,
  Users,
  type LucideIcon,
} from "lucide-react";

export interface MenuItem {
  /** Path rute lengkap, dipakai juga sebagai pageKey. */
  path: string;
  title: string;
  icon?: LucideIcon;
  /** Nomor tahap pengembangan tempat modul ini dibangun. */
  stage: number;
}

export interface MenuGroup {
  title: string;
  icon: LucideIcon;
  /** Grup tanpa anak punya satu item tunggal. */
  items: MenuItem[];
}

export const MENU_GROUPS: MenuGroup[] = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    items: [{ path: "/", title: "Ringkasan Operasional", stage: 1 }],
  },
  {
    title: "Peserta",
    icon: Users,
    items: [
      { path: "/peserta/daftar", title: "Daftar Peserta", stage: 2 },
      { path: "/peserta/pendaftaran", title: "Pendaftaran Peserta", stage: 2 },
      { path: "/peserta/asesmen", title: "Asesmen Awal", stage: 2 },
      { path: "/peserta/detail", title: "Detail & Riwayat Peserta", stage: 2 },
      { path: "/peserta/dokumen", title: "Dokumen Peserta", stage: 2 },
    ],
  },
  {
    title: "Program Peserta",
    icon: HeartPulse,
    items: [
      { path: "/program/aktif", title: "Program Aktif", stage: 3 },
      { path: "/program/pendaftaran", title: "Pendaftaran Program", stage: 3 },
      { path: "/program/template", title: "Template Program", stage: 3 },
      { path: "/program/progres", title: "Progres Program", stage: 3 },
    ],
  },
  {
    title: "Jadwal Layanan",
    icon: CalendarDays,
    items: [
      { path: "/jadwal/kalender", title: "Kalender", stage: 3 },
      { path: "/jadwal/generator", title: "Generator Jadwal", stage: 3 },
      { path: "/jadwal/online", title: "Sesi Online", stage: 3 },
      { path: "/jadwal/offline", title: "Sesi Offline", stage: 3 },
      { path: "/jadwal/kehadiran", title: "Kehadiran & Jadwal Ulang", stage: 6 },
    ],
  },
  {
    title: "Advisor & Pendamping",
    icon: UserRoundCheck,
    items: [
      { path: "/tenaga/advisor", title: "Daftar Advisor", stage: 3 },
      { path: "/tenaga/pendamping", title: "Daftar Pendamping", stage: 3 },
      { path: "/tenaga/ketersediaan", title: "Ketersediaan", stage: 3 },
      { path: "/tenaga/penugasan", title: "Penugasan", stage: 3 },
    ],
  },
  {
    title: "Layanan Penunjang",
    icon: FlaskConical,
    items: [
      { path: "/penunjang/laboratorium", title: "Pemeriksaan Laboratorium", stage: 4 },
      { path: "/penunjang/gizi", title: "Diet & Konsultasi Gizi", stage: 4 },
      { path: "/penunjang/obat", title: "Obat", stage: 4 },
      { path: "/penunjang/alkes", title: "Alat Kesehatan", stage: 4 },
    ],
  },
  {
    title: "Materi Edukasi",
    icon: BookOpen,
    items: [
      { path: "/edukasi/katalog", title: "Katalog Materi", stage: 4 },
      { path: "/edukasi/kategori", title: "Kategori", stage: 4 },
      { path: "/edukasi/harga-akses", title: "Harga & Akses Materi", stage: 4 },
    ],
  },
  {
    title: "Katalog Layanan & Produk",
    icon: ShoppingBag,
    items: [
      { path: "/katalog/program", title: "Program", stage: 4 },
      { path: "/katalog/konsultasi", title: "Konsultasi", stage: 4 },
      { path: "/katalog/penunjang", title: "Layanan Penunjang", stage: 4 },
      { path: "/katalog/produk", title: "Produk & Materi", stage: 4 },
      { path: "/katalog/promo", title: "Promo & Penawaran", stage: 5 },
    ],
  },
  {
    title: "Pesanan & Pembayaran",
    icon: Receipt,
    items: [
      { path: "/pesanan/daftar", title: "Pesanan", stage: 5 },
      { path: "/pesanan/tagihan", title: "Tagihan", stage: 5 },
      { path: "/pesanan/pembayaran", title: "Pembayaran", stage: 5 },
      { path: "/pesanan/cicilan", title: "Cicilan", stage: 5 },
      { path: "/pesanan/refund", title: "Refund", stage: 5 },
    ],
  },
  {
    title: "DLI & Kegiatan Intensif",
    icon: Activity,
    items: [
      { path: "/dli", title: "Program Intensif", stage: 6 },
      { path: "/dli/lokasi", title: "Lokasi Kegiatan", stage: 6 },
      { path: "/dli/kegiatan", title: "Manajemen Kegiatan", stage: 6 },
    ],
  },
  {
    title: "Monitoring & Tindak Lanjut",
    icon: ClipboardList,
    items: [{ path: "/monitoring", title: "Monitoring Peserta", stage: 6 }],
  },
  {
    title: "Laporan",
    icon: BarChart3,
    items: [{ path: "/laporan", title: "Laporan Manajemen", stage: 7 }],
  },
  {
    title: "Pengaturan",
    icon: Settings,
    items: [
      { path: "/pengaturan/pengguna", title: "Pengguna & Hak Akses", stage: 7 },
      { path: "/pengaturan/cabang", title: "Cabang & Lokasi", stage: 7 },
      { path: "/pengaturan/template-program", title: "Template Program", stage: 7 },
      { path: "/pengaturan/konfigurasi-jadwal", title: "Konfigurasi Jadwal", stage: 7 },
      { path: "/pengaturan/konfigurasi-layanan", title: "Konfigurasi Layanan", stage: 7 },
      { path: "/pengaturan/audit", title: "Audit Log", stage: 7 },
    ],
  },
];

export function findMenuItem(path: string): { group: MenuGroup; item: MenuItem } | undefined {
  for (const group of MENU_GROUPS) {
    const item = group.items.find((entry) => entry.path === path);
    if (item) return { group, item };
  }
  return undefined;
}
