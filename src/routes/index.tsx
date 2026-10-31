import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowUpRight,
  CalendarCheck2,
  ClipboardList,
  FlaskConical,
  HeartPulse,
  ReceiptText,
  ShoppingBag,
  UserPlus,
  Users,
} from "lucide-react";

import {
  AGENDA_HARI_INI,
  AKTIVITAS_TERBARU,
  JADWAL_BENTROK,
  JADWAL_TENAGA_HARI_INI,
  PESERTA_TINDAK_LANJUT,
  PERMINTAAN_PENUNJANG,
  RINGKASAN_DASHBOARD,
  RINGKASAN_PROGRAM,
  SESI_MENUNGGU_KONFIRMASI,
  TUGAS_HARI_INI,
  TRANSAKSI_DEMO,
  type PesertaTindakLanjut,
  type TransaksiDemo,
} from "@/data/demo";
import { formatIDRShort, formatTanggal } from "@/lib/format";
import { cn } from "@/lib/utils";
import { DataTable, type DataTableColumn } from "@/components/common/data-table";
import { Modal } from "@/components/common/modal";
import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard · Sentra RSDI" },
      {
        name: "description",
        content:
          "Ringkasan operasional harian Sentra RSDI: peserta, program, jadwal layanan, permintaan penunjang, pesanan, tagihan, dan tindak lanjut.",
      },
      { property: "og:title", content: "Dashboard · Sentra RSDI" },
      {
        property: "og:description",
        content:
          "Ringkasan operasional harian Sentra RSDI: peserta, program, jadwal layanan, permintaan penunjang, pesanan, tagihan, dan tindak lanjut.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: DashboardPage,
});

function DashboardPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <PageHeader
        title="Dashboard"
        description={`Ringkasan operasional hari ini · ${formatTanggal(new Date())} WIB · seluruh angka adalah data simulasi`}
        actions={
          <Modal
            trigger={
              <Button size="sm" className="hidden sm:inline-flex">
                <UserPlus className="size-4" />
                Daftarkan Peserta
              </Button>
            }
            title="Pendaftaran Peserta"
            description="Modul pendaftaran Peserta dibangun pada Tahap 2. Pratinjau halamannya sudah tersedia dengan data simulasi."
            footer={
              <Button asChild>
                <Link to="/peserta/pendaftaran">Buka Halaman Pendaftaran</Link>
              </Button>
            }
          >
            <p className="text-sm text-muted-foreground">
              Saat backend terhubung, formulir bertahap dengan validasi, persetujuan layanan, dan nomor
              registrasi per cabang akan tersedia di halaman tersebut.
            </p>
          </Modal>
        }
      />

      <KpiSection />

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between pb-2">
            <CardTitle className="flex items-center gap-2 text-base">
              <CalendarCheck2 className="size-4 text-primary" />
              Kalender Layanan Hari Ini
            </CardTitle>
            <Button asChild variant="ghost" size="sm" className="text-primary hover:text-primary">
              <Link to="/jadwal/kalender">
                Kalender
                <ArrowUpRight className="size-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="hari-ini">
              <TabsList>
                <TabsTrigger value="hari-ini">Agenda Hari Ini ({RINGKASAN_DASHBOARD.jadwalHariIni})</TabsTrigger>
                <TabsTrigger value="konfirmasi">Menunggu Konfirmasi ({RINGKASAN_DASHBOARD.sesiMenungguKonfirmasi})</TabsTrigger>
              </TabsList>
              <TabsContent value="hari-ini" className="mt-3 space-y-2">
                {AGENDA_HARI_INI.map((sesi) => (
                  <Link
                    key={`${sesi.jam}-${sesi.judul}`}
                    to="/jadwal/kalender"
                    className="flex items-center gap-3 rounded-lg border border-border/70 bg-card px-3 py-2.5 transition-colors hover:border-primary/40"
                  >
                    <span className="w-12 shrink-0 text-center font-display text-sm font-bold text-primary">{sesi.jam}</span>
                    <span
                      className={cn("h-8 w-1 shrink-0 rounded-full", sesi.jenis === "Online" ? "bg-info" : "bg-success")}
                      title={sesi.jenis}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{sesi.judul}</p>
                      <p className="truncate text-xs text-muted-foreground">
                        {sesi.tenaga} · {sesi.lokasi}
                      </p>
                    </div>
                    <StatusBadge status={sesi.status} className="shrink-0" />
                  </Link>
                ))}
              </TabsContent>
              <TabsContent value="konfirmasi" className="mt-3 space-y-2">
                {SESI_MENUNGGU_KONFIRMASI.map((sesi) => (
                  <Link
                    key={sesi.id}
                    to="/jadwal/kehadiran"
                    className="flex items-center gap-3 rounded-lg border border-border/70 bg-card px-3 py-2.5 transition-colors hover:border-primary/40"
                  >
                    <span className="w-24 shrink-0 text-center font-display text-xs font-bold text-primary">{sesi.jam}</span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">
                        {sesi.judul} — {sesi.peserta}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">Tenaga: {sesi.tenaga}</p>
                    </div>
                    <StatusBadge status={sesi.menunggu} tone="warning" className="shrink-0" />
                  </Link>
                ))}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <PeringatanCard />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex-row items-center justify-between pb-2">
            <CardTitle className="text-base">Jadwal Advisor & Pendamping</CardTitle>
            <Button asChild variant="ghost" size="sm" className="text-primary hover:text-primary">
              <Link to="/tenaga/ketersediaan">
                Ketersediaan
                <ArrowUpRight className="size-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-2">
            {JADWAL_TENAGA_HARI_INI.map((tenaga) => (
              <div key={tenaga.nama} className="flex items-center gap-3 rounded-lg border border-border/70 px-3 py-2">
                <span
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-full text-[10px] font-bold",
                    tenaga.peran === "Advisor Diabetes" ? "bg-primary/10 text-primary" : "bg-success/10 text-success",
                  )}
                  title={tenaga.peran}
                >
                  {tenaga.nama.split(" ").map((k) => k[0]).slice(0, 2).join("")}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{tenaga.nama}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {tenaga.peran} · {tenaga.sesiHariIni} sesi hari ini
                    {tenaga.sesiBerikutnya !== "—" ? ` · berikutnya ${tenaga.sesiBerikutnya}` : ""}
                  </p>
                </div>
                <StatusBadge status={tenaga.status} className="shrink-0" />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between pb-2">
            <CardTitle className="text-base">Ringkasan Program Peserta</CardTitle>
            <Button asChild variant="ghost" size="sm" className="text-primary hover:text-primary">
              <Link to="/program/aktif">
                Program Aktif
                <ArrowUpRight className="size-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {RINGKASAN_PROGRAM.map((program) => (
              <Link key={program.program} to="/program/progres" className="block rounded-lg border border-border/70 px-3 py-2 transition-colors hover:border-primary/40">
                <div className="flex items-center justify-between gap-2">
                  <p className="min-w-0 truncate text-sm font-medium">{program.program}</p>
                  <StatusBadge status={program.status} tone={program.status === "Berjalan" ? "success" : "neutral"} className="shrink-0" />
                </div>
                <div className="mt-1.5 flex items-center gap-2">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${program.sesiTotal ? (program.sesiTerlaksana / program.sesiTotal) * 100 : 0}%` }}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {program.sesiTerlaksana}/{program.sesiTotal} sesi · {program.pesertaAktif} peserta
                  </span>
                </div>
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex-row items-center justify-between pb-2">
            <CardTitle className="text-base">Peserta Perlu Ditindaklanjuti</CardTitle>
            <Button asChild variant="ghost" size="sm" className="text-primary hover:text-primary">
              <Link to="/monitoring">
                Monitoring
                <ArrowUpRight className="size-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <DataTable<PesertaTindakLanjut>
              rowKey={(r) => r.id}
              rows={PESERTA_TINDAK_LANJUT}
              searchText={(r) => `${r.nama} ${r.hal}`}
              searchPlaceholder="Cari peserta…"
              pageSize={4}
              emptyTitle="Tidak ada tindak lanjut"
              emptyDescription="Seluruh peserta sudah ditindaklanjuti."
              columns={
                [
                  {
                    key: "nama",
                    header: "Peserta",
                    render: (r) => (
                      <div className="min-w-0">
                        <p className="truncate font-medium">{r.nama}</p>
                        <p className="max-w-56 truncate text-xs text-muted-foreground">{r.hal}</p>
                      </div>
                    ),
                  },
                  { key: "kategori", header: "Kategori", render: (r) => <StatusBadge status={r.kategori} tone="info" /> },
                  {
                    key: "prioritas",
                    header: "Prioritas",
                    render: (r) => <StatusBadge status={r.prioritas} tone={r.prioritas === "Tinggi" ? "danger" : "warning"} />,
                  },
                  { key: "tenggat", header: "Tenggat", render: (r) => <span className="whitespace-nowrap text-xs">{r.tenggat}</span> },
                ] as DataTableColumn<PesertaTindakLanjut>[]
              }
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between pb-2">
            <CardTitle className="text-base">Pesanan & Transaksi Terbaru</CardTitle>
            <Button asChild variant="ghost" size="sm" className="text-primary hover:text-primary">
              <Link to="/pesanan/daftar">
                Pesanan
                <ArrowUpRight className="size-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <DataTable<TransaksiDemo>
              rowKey={(r) => r.id}
              rows={TRANSAKSI_DEMO}
              searchText={(r) => `${r.peserta} ${r.item} ${r.id}`}
              searchPlaceholder="Cari transaksi…"
              pageSize={4}
              emptyTitle="Belum ada transaksi"
              columns={
                [
                  {
                    key: "peserta",
                    header: "Peserta",
                    render: (r) => (
                      <div className="min-w-0">
                        <p className="truncate font-medium">{r.peserta}</p>
                        <p className="max-w-48 truncate text-xs text-muted-foreground">{r.item}</p>
                      </div>
                    ),
                  },
                  { key: "nilai", header: "Nilai", render: (r) => <span className="whitespace-nowrap font-medium">{formatIDRShort(r.nilai)}</span> },
                  { key: "status", header: "Status", render: (r) => <StatusBadge status={r.status} /> },
                ] as DataTableColumn<TransaksiDemo>[]
              }
            />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Permintaan Layanan Penunjang</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {PERMINTAAN_PENUNJANG.map((item) => (
              <Link
                key={item.jenis}
                to={item.path}
                className="flex items-center gap-3 rounded-lg border border-border/70 px-3 py-2 transition-colors hover:border-primary/40"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <FlaskConical className="size-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{item.jenis}</p>
                  <p className="truncate text-xs text-muted-foreground">{item.keterangan}</p>
                </div>
                <span className="shrink-0 text-xs font-semibold text-primary">{item.baru} baru</span>
              </Link>
            ))}
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between pb-2">
            <CardTitle className="text-base">Aktivitas Operasional Terbaru</CardTitle>
            <Button asChild variant="ghost" size="sm" className="text-primary hover:text-primary">
              <Link to="/pengaturan/audit">
                Audit Log
                <ArrowUpRight className="size-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <ol className="relative space-y-3 border-l border-border pl-4">
              {AKTIVITAS_TERBARU.map((aktivitas) => (
                <li key={`${aktivitas.waktu}-${aktivitas.aksi}`} className="relative">
                  <span className="absolute -left-[21px] top-1 size-2.5 rounded-full border-2 border-card bg-primary" />
                  <p className="text-sm leading-snug">{aktivitas.aksi}</p>
                  <p className="text-xs text-muted-foreground">
                    {aktivitas.waktu} WIB · {aktivitas.pengguna} · {aktivitas.tipe}
                  </p>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

const KPI_ITEMS = [
  { to: "/peserta/daftar", icon: Users, label: "Total Peserta Terdaftar", ambil: (r: typeof RINGKASAN_DASHBOARD) => `${r.totalPesertaTerdaftar}`, detail: "Seluruh riwayat pendaftaran" },
  { to: "/program/aktif", icon: HeartPulse, label: "Peserta Program Aktif", ambil: (r: typeof RINGKASAN_DASHBOARD) => `${r.pesertaProgramAktif}`, detail: "Dalam program yang berjalan" },
  { to: "/peserta/asesmen", icon: ClipboardList, label: "Asesmen Belum Lengkap", ambil: (r: typeof RINGKASAN_DASHBOARD) => `${r.asesmenBelumLengkap}`, detail: "Menunggu kelengkapan data" },
  { to: "/jadwal/kalender", icon: CalendarCheck2, label: "Jadwal Layanan Hari Ini", ambil: (r: typeof RINGKASAN_DASHBOARD) => `${r.jadwalHariIni}`, detail: "Sesi online dan offline" },
  { to: "/jadwal/kehadiran", icon: CalendarCheck2, label: "Sesi Menunggu Konfirmasi", ambil: (r: typeof RINGKASAN_DASHBOARD) => `${r.sesiMenungguKonfirmasi}`, detail: "Perlu konfirmasi peserta/tenaga" },
  { to: "/monitoring", icon: ClipboardList, label: "Tugas Belum Selesai", ambil: (r: typeof RINGKASAN_DASHBOARD) => `${r.tugasBelumSelesai}`, detail: "Termasuk 2 tugas terlambat" },
  { to: "/pesanan/daftar", icon: ShoppingBag, label: "Pesanan Belum Selesai", ambil: (r: typeof RINGKASAN_DASHBOARD) => `${r.pesananBelumSelesai}`, detail: "Layanan dan produk" },
  { to: "/pesanan/tagihan", icon: ReceiptText, label: "Tagihan Belum Lunas", ambil: (r: typeof RINGKASAN_DASHBOARD) => `${r.tagihanBelumLunas}`, detail: `Nilai ${formatIDRShort(RINGKASAN_DASHBOARD.nilaiTagihanBelumLunas)}` },
] as const;

function KpiSection() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {KPI_ITEMS.map((kpi) => (
        <Link
          key={kpi.label}
          to={kpi.to}
          className="group rounded-2xl border border-border bg-card p-4 shadow-sm transition-colors hover:border-primary/40"
        >
          <div className="flex items-center justify-between">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary/8 text-primary">
              <kpi.icon className="size-4" />
            </span>
            <ArrowUpRight className="size-4 text-muted-foreground/40 transition-colors group-hover:text-primary" />
          </div>
          <p className="mt-2.5 font-display text-2xl font-bold leading-none text-foreground">{kpi.ambil(RINGKASAN_DASHBOARD)}</p>
          <p className="mt-1.5 text-sm font-medium leading-tight text-foreground/90">{kpi.label}</p>
          <p className="mt-0.5 text-xs text-muted-foreground">{kpi.detail}</p>
        </Link>
      ))}
    </div>
  );
}

/** Peringatan jadwal bentrok dan tugas terlambat. */
function PeringatanCard() {
  const tugasTerlambat = TUGAS_HARI_INI.filter((t) => t.tenggat.includes("terlambat"));
  return (
    <Card className="border-warning/40">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-base text-warning-foreground">
          <AlertTriangle className="size-4 text-warning" />
          Peringatan
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {JADWAL_BENTROK.map((bentrok) => (
          <Link key={`${bentrok.jam}-${bentrok.judul}`} to="/jadwal/generator" className="block rounded-lg border border-warning/40 bg-warning/10 px-3 py-2 transition-colors hover:border-warning">
            <p className="text-sm font-medium leading-snug">
              Bentrok {bentrok.jam} — {bentrok.judul}
            </p>
            <p className="text-xs text-muted-foreground">
              {bentrok.tenaga} · {bentrok.detail}
            </p>
          </Link>
        ))}
        {tugasTerlambat.map((tugas) => (
          <Link key={tugas.id} to="/monitoring" className="block rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 transition-colors hover:border-destructive/60">
            <p className="text-sm font-medium leading-snug">Terlambat — {tugas.judul}</p>
            <p className="text-xs text-muted-foreground">
              {tugas.kategori} · tenggat {tugas.tenggat}
            </p>
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}
