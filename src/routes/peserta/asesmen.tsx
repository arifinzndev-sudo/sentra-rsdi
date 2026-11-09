import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, ClipboardList, Info, ShieldAlert } from "lucide-react";
import { useState } from "react";

import { ASESMEN_AWAL_DEMO, PESERTA_DAFTAR_DEMO, type StatusAsesmen } from "@/data/demo";
import { formatTanggalSingkat } from "@/lib/format";
import { DataTable, type DataTableColumn } from "@/components/common/data-table";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const Route = createFileRoute("/peserta/asesmen")({
  head: () => ({
    meta: [
      { title: "Asesmen Awal Peserta · Sentra RSDI" },
      {
        name: "description",
        content:
          "Status asesmen awal setiap Peserta: draft, menunggu verifikasi, perlu dilengkapi, dan terverifikasi. Data simulasi tanpa diagnosis otomatis.",
      },
      { property: "og:title", content: "Asesmen Awal Peserta · Sentra RSDI" },
      {
        property: "og:description",
        content:
          "Status asesmen awal setiap Peserta: draft, menunggu verifikasi, perlu dilengkapi, dan terverifikasi. Data simulasi tanpa diagnosis otomatis.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AsesmenAwalPage,
});

interface BarisAsesmen {
  pesertaId: string;
  nama: string;
  status: StatusAsesmen;
  diperbarui: string;
  diisiOleh: string;
  perluTinjauanTenaga: boolean;
}

function AsesmenAwalPage() {
  // Perubahan status bersifat sementara (simulasi); backend akan menyimpannya permanen.
  const [statusOverride, setStatusOverride] = useState<Record<string, StatusAsesmen>>({});

  const baris: BarisAsesmen[] = PESERTA_DAFTAR_DEMO.map((peserta) => {
    const asesmen = ASESMEN_AWAL_DEMO.find((a) => a.pesertaId === peserta.id);
    return {
      pesertaId: peserta.id,
      nama: peserta.namaKtp,
      status: statusOverride[peserta.id] ?? asesmen?.status ?? peserta.statusAsesmen,
      diperbarui: asesmen?.diperbarui ?? "—",
      diisiOleh: asesmen?.diisiOleh ?? "—",
      perluTinjauanTenaga: asesmen?.perluTinjauanTenaga ?? false,
    };
  });

  const hitung = (status: StatusAsesmen) => baris.filter((b) => b.status === status).length;

  function mintaKelengkapan(pesertaId: string) {
    setStatusOverride((prev) => ({ ...prev, [pesertaId]: "Perlu Dilengkapi" }));
  }

  const columns: DataTableColumn<BarisAsesmen>[] = [
    {
      key: "peserta",
      header: "Peserta",
      render: (r) => (
        <div className="min-w-0">
          <Link to="/peserta/detail" search={{ id: r.pesertaId }} className="truncate font-medium hover:text-primary hover:underline">
            {r.nama}
          </Link>
          <p className="font-mono text-xs text-muted-foreground">{r.pesertaId}</p>
        </div>
      ),
    },
    {
      key: "status",
      header: "Status Asesmen",
      render: (r) => (
        <div className="flex flex-wrap items-center gap-1.5">
          <StatusBadge status={r.status} />
          {r.perluTinjauanTenaga ? <StatusBadge status="Perlu Tinjauan" tone="warning" /> : null}
        </div>
      ),
    },
    {
      key: "diperbarui",
      header: "Terakhir Diperbarui",
      render: (r) => <span className="whitespace-nowrap text-xs">{r.diperbarui}</span>,
    },
    {
      key: "diisi",
      header: "Diisi Oleh",
      render: (r) => <span className="max-w-52 truncate text-xs">{r.diisiOleh}</span>,
    },
    {
      key: "aksi",
      header: "Aksi",
      render: (r) => (
        <div className="flex items-center gap-1">
          <Button asChild variant="ghost" size="sm" className="h-7 px-2 text-xs text-primary hover:text-primary">
            <Link to="/peserta/asesmen/formulir" search={{ peserta: r.pesertaId }}>
              {r.status === "Terverifikasi" ? "Lihat Formulir" : r.status === "Belum Mulai" ? "Isi Asesmen" : "Lengkapi"}
            </Link>
          </Button>
          {r.status !== "Terverifikasi" && r.status !== "Belum Mulai" ? (
            <ConfirmDialog
              trigger={
                <Button variant="ghost" size="sm" className="h-7 px-2 text-xs">
                  Minta Dilengkapi
                </Button>
              }
              title="Minta kelengkapan data?"
              description={`Peserta ${r.nama} akan ditandai "Perlu Dilengkapi" dan diminta melengkapi bagian yang belum terisi.`}
              confirmLabel="Ya, minta kelengkapan"
              onConfirm={() => mintaKelengkapan(r.pesertaId)}
            />
          ) : null}
        </div>
      ),
    },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <PageHeader
        title="Asesmen Awal Peserta"
        description="Kelengkapan data awal Peserta per kelompok formulir. Status asesmen menandai kelengkapan data — bukan diagnosis atau keputusan klinis. Data simulasi."
        stage={2}
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <KartuStatus label="Terverifikasi" nilai={hitung("Terverifikasi")} tone="success" />
        <KartuStatus label="Menunggu Verifikasi" nilai={hitung("Menunggu Verifikasi")} tone="neutral" />
        <KartuStatus label="Perlu Dilengkapi" nilai={hitung("Perlu Dilengkapi")} tone="warning" />
        <KartuStatus label="Draft" nilai={hitung("Draft")} tone="muted" />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Card className="border-info/30 bg-info/5">
          <CardContent className="flex items-start gap-2.5 p-3.5 text-sm">
            <Info className="mt-0.5 size-4 shrink-0 text-info" />
            <p className="leading-relaxed">
              Foto gula darah yang diunggah Peserta adalah <strong>dokumen belum terverifikasi</strong> sampai
              ditinjau tenaga berwenang. Isian yang diisi sendiri oleh Peserta bukan pengukuran tenaga.
            </p>
          </CardContent>
        </Card>
        <Card className="border-warning/30 bg-warning/5">
          <CardContent className="flex items-start gap-2.5 p-3.5 text-sm">
            <ShieldAlert className="mt-0.5 size-4 shrink-0 text-warning" />
            <p className="leading-relaxed">
              Modul ini <strong>tidak membuat diagnosis atau aturan triase otomatis</strong>. Aturan tindak lanjut
              klinis hanya dikonfigurasi setelah disetujui Penanggung Jawab Klinis RSDI.
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="pt-6">
          <DataTable
            rowKey={(r) => r.pesertaId}
            rows={baris}
            columns={columns}
            searchText={(r) => `${r.nama} ${r.pesertaId}`}
            searchPlaceholder="Cari peserta…"
            pageSize={8}
            emptyTitle="Belum ada data asesmen"
            emptyDescription="Daftar Peserta akan muncul di sini."
          />
        </CardContent>
      </Card>

      <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <ClipboardList className="size-3.5" />
        Aksi "Minta Dilengkapi" pada simulasi ini hanya mengubah status di halaman; setelah backend terhubung,
        perubahan akan tersimpan dan tercatat pada riwayat Peserta.
      </p>
    </div>
  );
}

function KartuStatus({ label, nilai, tone }: { label: string; nilai: number; tone: "success" | "neutral" | "warning" | "muted" }) {
  const warna = tone === "success" ? "text-success" : tone === "warning" ? "text-warning" : "text-foreground";
  return (
    <Card>
      <CardContent className="p-4">
        <p className={`font-display text-2xl font-bold leading-none ${warna}`}>{nilai}</p>
        <p className="mt-1.5 text-sm font-medium leading-tight">{label}</p>
        <Link
          to="/peserta/asesmen/formulir"
          search={{ peserta: undefined }}
          className="mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-primary"
        >
          Buka formulir asesmen
          <ArrowUpRight className="size-3" />
        </Link>
      </CardContent>
    </Card>
  );
}
