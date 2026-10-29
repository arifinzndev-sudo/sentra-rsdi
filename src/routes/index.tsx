import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  CalendarCheck2,
  ClipboardList,
  HeartPulse,
  ReceiptText,
  UserPlus,
  Users,
} from "lucide-react";

import {
  AGENDA_HARI_INI,
  PENDAFTARAN_BULANAN,
  PESERTA_DEMO,
  RINGKASAN_DASHBOARD,
  STATUS_PEMBAYARAN,
  TUGAS_HARI_INI,
} from "@/data/demo";
import { formatIDRShort, formatTanggal } from "@/lib/format";
import { cn } from "@/lib/utils";
import { DemoTable, type DemoColumn } from "@/components/demo-table";
import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard · Sentra RSDI" },
      {
        name: "description",
        content:
          "Ringkasan operasional harian Sentra RSDI: peserta aktif, agenda sesi, status pembayaran, dan daftar tugas.",
      },
      { property: "og:title", content: "Dashboard · Sentra RSDI" },
      {
        property: "og:description",
        content:
          "Ringkasan operasional harian Sentra RSDI: peserta aktif, agenda sesi, status pembayaran, dan daftar tugas.",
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
        description={`Ringkasan operasional hari ini · ${formatTanggal(new Date())} WIB`}
        actions={
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link to="/peserta/pendaftaran">
              <UserPlus className="size-4" />
              Daftarkan Peserta
            </Link>
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          to="/peserta/daftar"
          icon={Users}
          label="Peserta Aktif"
          value={`${RINGKASAN_DASHBOARD.pesertaAktif}`}
          detail={`+${RINGKASAN_DASHBOARD.pesertaBaruBulanIni} peserta baru bulan ini`}
        />
        <KpiCard
          to="/jadwal/kalender"
          icon={CalendarCheck2}
          label="Sesi Hari Ini"
          value={`${RINGKASAN_DASHBOARD.sesiHariIni}`}
          detail="1 sesi dijadwalkan ulang"
        />
        <KpiCard
          to="/program/aktif"
          icon={HeartPulse}
          label="Program Berjalan"
          value={`${RINGKASAN_DASHBOARD.programBerjalan}`}
          detail="DLC 1, DLC 2, DLI, Konsultasi"
        />
        <KpiCard
          to="/pesanan/tagihan"
          icon={ReceiptText}
          label="Tagihan Belum Lunas"
          value={`${RINGKASAN_DASHBOARD.tagihanBelumLunas}`}
          detail={`Nilai ${formatIDRShort(RINGKASAN_DASHBOARD.nilaiTagihanBelumLunas)}`}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Pendaftaran Peserta — 6 Bulan Terakhir</CardTitle>
          </CardHeader>
          <CardContent>
            <BarChartDemo data={PENDAFTARAN_BULANAN} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Status Pembayaran</CardTitle>
          </CardHeader>
          <CardContent>
            <DonutDemo data={STATUS_PEMBAYARAN} />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between pb-2">
            <CardTitle className="text-base">Agenda Hari Ini</CardTitle>
            <Button asChild variant="ghost" size="sm" className="text-primary hover:text-primary">
              <Link to="/jadwal/kalender">
                Kalender
                <ArrowUpRight className="size-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-2">
            {AGENDA_HARI_INI.map((sesi) => (
              <div
                key={`${sesi.jam}-${sesi.judul}`}
                className="flex items-center gap-3 rounded-lg border border-border/70 bg-card px-3 py-2.5"
              >
                <span className="w-12 shrink-0 text-center font-display text-sm font-bold text-primary">{sesi.jam}</span>
                <span
                  className={cn(
                    "h-8 w-1 shrink-0 rounded-full",
                    sesi.jenis === "Online" ? "bg-info" : "bg-success",
                  )}
                  title={sesi.jenis}
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{sesi.judul}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {sesi.tenaga} · {sesi.lokasi}
                  </p>
                </div>
                <StatusBadge status={sesi.status} className="shrink-0" />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between pb-2">
            <CardTitle className="flex items-center gap-2 text-base">
              <ClipboardList className="size-4 text-primary" />
              Daftar Tugas
            </CardTitle>
            <span className="text-xs text-muted-foreground">{RINGKASAN_DASHBOARD.tugasTerbuka} terbuka</span>
          </CardHeader>
          <CardContent className="space-y-2">
            {TUGAS_HARI_INI.map((tugas) => (
              <div key={tugas.id} className="flex items-start gap-2.5 rounded-lg border border-border/70 px-3 py-2">
                <span
                  className={cn(
                    "mt-0.5 size-2 shrink-0 rounded-full",
                    tugas.prioritas === "Tinggi" && "bg-destructive",
                    tugas.prioritas === "Sedang" && "bg-warning",
                    tugas.prioritas === "Rendah" && "bg-muted-foreground/40",
                  )}
                  title={`Prioritas ${tugas.prioritas}`}
                />
                <div className="min-w-0">
                  <p className="text-sm leading-snug">{tugas.judul}</p>
                  <p className="text-xs text-muted-foreground">
                    {tugas.kategori} · {tugas.tenggat}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex-row items-center justify-between pb-2">
          <CardTitle className="text-base">Peserta Terbaru</CardTitle>
          <Button asChild variant="ghost" size="sm" className="text-primary hover:text-primary">
            <Link to="/peserta/daftar">
              Lihat Semua
              <ArrowUpRight className="size-4" />
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
          <DemoTable<PESERTA_ROW>
            rowKey={(r) => r.id}
            rows={PESERTA_DEMO.slice(0, 5)}
            columns={
              [
                { key: "id", header: "ID Peserta", render: (r) => <span className="font-mono text-xs">{r.id}</span> },
                { key: "nama", header: "Nama Peserta", render: (r) => <span className="font-medium">{r.nama}</span> },
                { key: "program", header: "Program Peserta", render: (r) => r.program },
                { key: "status", header: "Status", render: (r) => <StatusBadge status={r.status} /> },
                { key: "pembayaran", header: "Pembayaran", render: (r) => <StatusBadge status={r.pembayaran} /> },
                { key: "progres", header: "Progres", render: (r) => `${r.progres}%` },
              ] as DemoColumn<PESERTA_ROW>[]
            }
          />
        </CardContent>
      </Card>
    </div>
  );
}

type PESERTA_ROW = (typeof PESERTA_DEMO)[number];

function KpiCard({
  to,
  icon: Icon,
  label,
  value,
  detail,
}: {
  to: string;
  icon: typeof Users;
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <Link
      to={to}
      className="group rounded-2xl border border-border bg-card p-4 shadow-sm transition-colors hover:border-primary/40"
    >
      <div className="flex items-center justify-between">
        <span className="flex size-9 items-center justify-center rounded-xl bg-primary/8 text-primary">
          <Icon className="size-4.5" />
        </span>
        <ArrowUpRight className="size-4 text-muted-foreground/40 transition-colors group-hover:text-primary" />
      </div>
      <p className="mt-3 font-display text-2xl font-bold leading-none text-foreground">{value}</p>
      <p className="mt-1.5 text-sm font-medium text-foreground/90">{label}</p>
      <p className="mt-0.5 text-xs text-muted-foreground">{detail}</p>
    </Link>
  );
}

function BarChartDemo({ data }: { data: { bulan: string; peserta: number }[] }) {
  const max = Math.max(...data.map((d) => d.peserta));
  return (
    <div className="flex h-44 items-stretch gap-3 pt-2" aria-label="Grafik pendaftaran peserta per bulan">
      {data.map((d) => (
        <div key={d.bulan} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
          <span className="text-xs font-semibold text-foreground/80">{d.peserta}</span>
          <div
            className="w-full max-w-12 rounded-t-md bg-gradient-to-t from-primary/70 to-primary transition-all"
            style={{ height: `${Math.max((d.peserta / max) * 55, 6)}%` }}
          />
          <span className="text-xs text-muted-foreground">{d.bulan}</span>
        </div>
      ))}
    </div>
  );
}

function DonutDemo({ data }: { data: { label: string; nilai: number; warna: string }[] }) {
  const total = data.reduce((acc, d) => acc + d.nilai, 0);
  let kumulatif = 0;
  const stops = data
    .map((d) => {
      const from = (kumulatif / total) * 360;
      kumulatif += d.nilai;
      const to = (kumulatif / total) * 360;
      return `${d.warna} ${from}deg ${to}deg`;
    })
    .join(", ");

  return (
    <div className="flex items-center gap-4 pt-2">
      <div
        className="relative size-32 shrink-0 rounded-full"
        style={{ background: `conic-gradient(${stops})` }}
        role="img"
        aria-label="Diagram status pembayaran"
      >
        <div className="absolute inset-3 flex items-center justify-center rounded-full bg-card">
          <div className="text-center">
            <p className="font-display text-xl font-bold leading-none">{total}</p>
            <p className="text-[10px] text-muted-foreground">tagihan</p>
          </div>
        </div>
      </div>
      <ul className="min-w-0 flex-1 space-y-2">
        {data.map((d) => (
          <li key={d.label} className="flex items-center gap-2 text-xs">
            <span className="size-2.5 shrink-0 rounded-sm" style={{ background: d.warna }} />
            <span className="min-w-0 flex-1 truncate text-foreground/85">{d.label}</span>
            <span className="font-semibold">{d.nilai}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
