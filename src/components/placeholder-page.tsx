import { CalendarCheck2, CircleUserRound, FileText, LayoutList, ListChecks, ShieldCheck } from "lucide-react";

import { getPageConfig } from "@/data/pages";
import {
  AGENDA_HARI_INI,
  CABANG_DEMO,
  PESERTA_DEMO,
  TARIF_DEMO,
  TENAGA_DEMO,
  TRANSAKSI_DEMO,
} from "@/data/demo";
import { formatIDR, formatIDRShort, formatTanggalSingkat } from "@/lib/format";
import { findMenuItem } from "@/lib/menu";
import { DemoTable, type DemoColumn } from "@/components/demo-table";
import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const FITUR_ICONS = [LayoutList, CircleUserRound, FileText, ListChecks, ShieldCheck, CalendarCheck2];

/** Halaman placeholder modul: judul, rencana modul, dan pratinjau data demo. */
export function PlaceholderPage({ pageKey }: { pageKey: string }) {
  const config = getPageConfig(pageKey);
  const found = findMenuItem(pageKey);

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <PageHeader title={config.title} description={config.description} stage={found?.item.stage} />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        {config.demo ? (
          <Card className="order-1">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Pratinjau Data Demo</CardTitle>
              <p className="text-xs text-muted-foreground">
                Contoh tampilan memakai data demo sintetis — bukan data nyata.
              </p>
            </CardHeader>
            <CardContent>{renderDemoTable(config.demo)}</CardContent>
          </Card>
        ) : (
          <Card className="order-2 border-dashed">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Belum Tersedia</CardTitle>
              <p className="text-xs text-muted-foreground">
                Modul ini akan dibangun pada tahap berikutnya tanpa mengubah fondasi aplikasi.
              </p>
            </CardHeader>
            <CardContent className="flex h-40 items-center justify-center rounded-lg bg-muted/50 text-sm text-muted-foreground">
              Formulir dan tabel modul {config.title} akan muncul di sini.
            </CardContent>
          </Card>
        )}

        <Card className="order-3 h-fit">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Rencana Modul</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {config.features.map((feature, i) => {
                const Icon = FITUR_ICONS[i % FITUR_ICONS.length] ?? LayoutList;
                return (
                  <li key={feature} className="flex gap-2.5 text-sm leading-snug text-foreground/90">
                    <Icon className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>{feature}</span>
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function renderDemoTable(demo: string) {
  switch (demo) {
    case "peserta":
      return (
        <DemoTable
          rowKey={(r) => r.id}
          rows={PESERTA_DEMO}
          columns={
            [
              { key: "id", header: "ID Peserta", render: (r) => <span className="font-mono text-xs">{r.id}</span> },
              { key: "nama", header: "Nama Peserta", render: (r) => <span className="font-medium">{r.nama}</span> },
              { key: "program", header: "Program Peserta", render: (r) => r.program },
              { key: "cabang", header: "Cabang", render: (r) => r.cabang },
              { key: "status", header: "Status", render: (r) => <StatusBadge status={r.status} /> },
              { key: "pembayaran", header: "Pembayaran", render: (r) => <StatusBadge status={r.pembayaran} /> },
              { key: "progres", header: "Progres", render: (r) => `${r.progres}%` },
            ] as DemoColumn<(typeof PESERTA_DEMO)[number]>[]
          }
        />
      );
    case "tarif":
      return (
        <DemoTable
          rowKey={(r) => r.kode}
          rows={TARIF_DEMO}
          columns={
            [
              { key: "kode", header: "Kode", render: (r) => <span className="font-mono text-xs">{r.kode}</span> },
              { key: "nama", header: "Program / Layanan", render: (r) => <span className="font-medium">{r.nama}</span> },
              { key: "kategori", header: "Kategori", render: (r) => r.kategori },
              {
                key: "tarif",
                header: "Tarif Normal",
                render: (r) => (r.tarifNormal ? formatIDR(r.tarifNormal) : "Belum ditetapkan"),
              },
              {
                key: "promo",
                header: "Tarif Promo",
                render: (r) => (r.tarifPromo ? formatIDR(r.tarifPromo) : "—"),
              },
              { key: "status", header: "Status", render: (r) => <StatusBadge status={r.status} /> },
            ] as DemoColumn<(typeof TARIF_DEMO)[number]>[]
          }
        />
      );
    case "tenaga":
      return (
        <DemoTable
          rowKey={(r) => r.id}
          rows={TENAGA_DEMO}
          columns={
            [
              { key: "id", header: "ID", render: (r) => <span className="font-mono text-xs">{r.id}</span> },
              { key: "nama", header: "Nama Tenaga", render: (r) => <span className="font-medium">{r.nama}</span> },
              { key: "peran", header: "Peran", render: (r) => r.peran },
              { key: "cabang", header: "Cabang", render: (r) => r.cabang },
              { key: "status", header: "Status", render: (r) => <StatusBadge status={r.status} /> },
              {
                key: "beban",
                header: "Beban Sesi",
                render: (r) => (r.kapasitasSesi ? `${r.bebanSesi} / ${r.kapasitasSesi}` : "—"),
              },
            ] as DemoColumn<(typeof TENAGA_DEMO)[number]>[]
          }
        />
      );
    case "agenda":
      return (
        <DemoTable
          rowKey={(r) => `${r.jam}-${r.judul}`}
          rows={AGENDA_HARI_INI}
          columns={
            [
              { key: "jam", header: "Jam (WIB)", render: (r) => <span className="font-medium">{r.jam}</span> },
              { key: "judul", header: "Sesi", render: (r) => r.judul },
              { key: "jenis", header: "Jenis", render: (r) => <StatusBadge status={r.jenis === "Online" ? "Asesmen" : "Terlaksana"} tone={r.jenis === "Online" ? "info" : "success"} /> },
              { key: "tenaga", header: "Tenaga", render: (r) => r.tenaga },
              { key: "lokasi", header: "Lokasi", render: (r) => r.lokasi },
              { key: "status", header: "Status", render: (r) => <StatusBadge status={r.status} /> },
            ] as DemoColumn<(typeof AGENDA_HARI_INI)[number]>[]
          }
        />
      );
    case "transaksi":
      return (
        <DemoTable
          rowKey={(r) => r.id}
          rows={TRANSAKSI_DEMO}
          columns={
            [
              { key: "id", header: "No. Tagihan", render: (r) => <span className="font-mono text-xs">{r.id}</span> },
              { key: "peserta", header: "Peserta", render: (r) => <span className="font-medium">{r.peserta}</span> },
              { key: "item", header: "Item", render: (r) => r.item },
              { key: "nilai", header: "Nilai", render: (r) => formatIDRShort(r.nilai) },
              { key: "status", header: "Status", render: (r) => <StatusBadge status={r.status} /> },
              { key: "tanggal", header: "Tanggal", render: (r) => formatTanggalSingkat(r.tanggal) },
            ] as DemoColumn<(typeof TRANSAKSI_DEMO)[number]>[]
          }
        />
      );
    case "cabang":
      return (
        <DemoTable
          rowKey={(r) => r.kode}
          rows={CABANG_DEMO}
          columns={
            [
              { key: "kode", header: "Kode", render: (r) => <span className="font-mono text-xs">{r.kode}</span> },
              { key: "nama", header: "Cabang", render: (r) => <span className="font-medium">{r.nama}</span> },
              { key: "alamat", header: "Alamat", render: (r) => r.alamat },
              { key: "pic", header: "PIC", render: (r) => r.pic },
              { key: "status", header: "Status", render: (r) => <StatusBadge status={r.status} /> },
            ] as DemoColumn<(typeof CABANG_DEMO)[number]>[]
          }
        />
      );
    default:
      return null;
  }
}
