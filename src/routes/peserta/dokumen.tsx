import { createFileRoute, Link } from "@tanstack/react-router";
import { Lock, UploadCloud } from "lucide-react";
import { useMemo, useState } from "react";

import { DOKUMEN_PESERTA_DEMO, PESERTA_DAFTAR_DEMO, type DokumenPesertaDemo, type JenisDokumenPeserta } from "@/data/demo";
import { DataTable, type DataTableColumn, type DataTableFilter } from "@/components/common/data-table";
import { FileUploadField } from "@/components/common/file-upload";
import { SelectField } from "@/components/common/form-fields";
import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export const Route = createFileRoute("/peserta/dokumen")({
  head: () => ({
    meta: [
      { title: "Dokumen Peserta · Sentra RSDI" },
      {
        name: "description",
        content:
          "Registri metadata dokumen Peserta (KTP, foto gula darah, hasil lab, persetujuan) dengan pembatasan akses per peran. Data simulasi.",
      },
      { property: "og:title", content: "Dokumen Peserta · Sentra RSDI" },
      {
        property: "og:description",
        content:
          "Registri metadata dokumen Peserta (KTP, foto gula darah, hasil lab, persetujuan) dengan pembatasan akses per peran. Data simulasi.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: DokumenPesertaPage,
});

const JENIS_DOKUMEN_OPTIONS: JenisDokumenPeserta[] = [
  "KTP",
  "Foto GDP",
  "Foto GD 2 Jam PP",
  "Foto GD Sewaktu",
  "Foto Luka",
  "Hasil Laboratorium",
  "Persetujuan Layanan",
];

function namaPeserta(pesertaId: string): string {
  return PESERTA_DAFTAR_DEMO.find((p) => p.id === pesertaId)?.namaKtp ?? pesertaId;
}

function DokumenPesertaPage() {
  const [rows, setRows] = useState<DokumenPesertaDemo[]>(DOKUMEN_PESERTA_DEMO);
  const [filterPeserta, setFilterPeserta] = useState("semua");
  const [filterJenis, setFilterJenis] = useState("semua");
  const [filterVerifikasi, setFilterVerifikasi] = useState("semua");

  const [openUnggah, setOpenUnggah] = useState(false);
  const [unggahPeserta, setUnggahPeserta] = useState("");
  const [unggahJenis, setUnggahJenis] = useState("");
  const [unggahFile, setUnggahFile] = useState<File | null>(null);

  const pesertaOptions = useMemo(
    () => PESERTA_DAFTAR_DEMO.map((p) => ({ value: p.id, label: `${p.namaKtp} (${p.id})` })),
    [],
  );

  function bukaUnggah() {
    setUnggahPeserta("");
    setUnggahJenis("");
    setUnggahFile(null);
    setOpenUnggah(true);
  }

  function simpanDokumen() {
    if (!unggahPeserta || !unggahJenis || !unggahFile) return;
    const kini = new Date();
    const waktu = `${kini.toISOString().slice(0, 10)} ${String(kini.getHours()).padStart(2, "0")}.${String(kini.getMinutes()).padStart(2, "0")}`;
    const baru: DokumenPesertaDemo = {
      id: `DOC-${String(rows.length + 1).padStart(3, "0")}`,
      pesertaId: unggahPeserta,
      jenis: unggahJenis as JenisDokumenPeserta,
      namaFile: unggahFile.name,
      ukuranKb: Math.max(1, Math.round(unggahFile.size / 1024)),
      diunggah: waktu,
      pengunggah: "Admin Sistem (simulasi)",
      statusVerifikasi: "Menunggu Verifikasi",
      akses: "Terbatas: Advisor, Klinis, Admin",
    };
    setRows((prev) => [baru, ...prev]);
    setOpenUnggah(false);
  }

  const filters: DataTableFilter<DokumenPesertaDemo>[] = [
    {
      key: "peserta",
      label: "Peserta",
      options: PESERTA_DAFTAR_DEMO.map((p) => p.namaKtp),
      accessor: (r) => namaPeserta(r.pesertaId),
      value: filterPeserta,
      onChange: setFilterPeserta,
    },
    {
      key: "jenis",
      label: "Jenis Dokumen",
      options: [...JENIS_DOKUMEN_OPTIONS],
      accessor: (r) => r.jenis,
      value: filterJenis,
      onChange: setFilterJenis,
    },
    {
      key: "verifikasi",
      label: "Status Verifikasi",
      options: ["Terverifikasi", "Menunggu Verifikasi", "Ditolak"],
      accessor: (r) => r.statusVerifikasi,
      value: filterVerifikasi,
      onChange: setFilterVerifikasi,
    },
  ];

  const columns: DataTableColumn<DokumenPesertaDemo>[] = [
    {
      key: "jenis",
      header: "Jenis Dokumen",
      render: (r) => (
        <div>
          <p className="font-medium">{r.jenis}</p>
          <p className="font-mono text-xs text-muted-foreground">{r.namaFile}</p>
        </div>
      ),
    },
    {
      key: "peserta",
      header: "Peserta",
      render: (r) => (
        <Link to="/peserta/detail" search={{ id: r.pesertaId }} className="text-sm hover:text-primary hover:underline">
          {namaPeserta(r.pesertaId)}
        </Link>
      ),
    },
    {
      key: "unggah",
      header: "Diunggah",
      render: (r) => (
        <div className="text-xs">
          <p className="whitespace-nowrap">{r.diunggah} WIB</p>
          <p className="text-muted-foreground">{r.pengunggah}</p>
        </div>
      ),
    },
    { key: "ukuran", header: "Ukuran", render: (r) => <span className="whitespace-nowrap text-xs">{r.ukuranKb} KB</span> },
    { key: "verifikasi", header: "Verifikasi", render: (r) => <StatusBadge status={r.statusVerifikasi} /> },
    {
      key: "akses",
      header: "Akses",
      render: (r) => (
        <span className="inline-flex items-center gap-1 whitespace-nowrap text-xs text-muted-foreground">
          <Lock className="size-3" />
          {r.akses}
        </span>
      ),
    },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <PageHeader
        title="Dokumen Peserta"
        description="Metadata dokumen Peserta: jenis, waktu unggah, pengunggah, dan status verifikasi. Berkas disimpan privat dan aksesnya dibatasi per peran — penegakan penuh menunggu backend. Data simulasi."
        stage={2}
        actions={
          <Button size="sm" onClick={bukaUnggah}>
            <UploadCloud className="size-4" />
            Unggah Dokumen
          </Button>
        }
      />

      <DataTable
        rowKey={(r) => r.id}
        rows={rows}
        columns={columns}
        searchText={(r) => `${r.jenis} ${r.namaFile} ${namaPeserta(r.pesertaId)}`}
        searchPlaceholder="Cari jenis, nama file, atau peserta…"
        filters={filters}
        pageSize={8}
        emptyTitle="Belum ada dokumen"
        emptyDescription="Dokumen yang diunggah akan muncul di sini."
      />

      {/* Dialog: Unggah Dokumen */}
      <Dialog open={openUnggah} onOpenChange={setOpenUnggah}>
        <DialogContent className="sm:max-w-[520px]">
          <DialogHeader>
            <DialogTitle>Unggah Dokumen Peserta</DialogTitle>
            <DialogDescription>
              Validasi tipe (JPEG/PNG/WebP) dan ukuran (maks. 10 MB) berjalan di sisi peramban saat ini; validasi
              server dan penyimpanan privat aktif setelah backend terhubung.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <SelectField label="Peserta" value={unggahPeserta} onChange={setUnggahPeserta} options={pesertaOptions} placeholder="Pilih peserta…" required />
            <SelectField
              label="Jenis Dokumen"
              value={unggahJenis}
              onChange={setUnggahJenis}
              options={JENIS_DOKUMEN_OPTIONS.map((j) => ({ value: j, label: j }))}
              placeholder="Pilih jenis…"
              required
            />
            <FileUploadField
              label="Berkas"
              required
              file={unggahFile}
              onChange={setUnggahFile}
              hint="Satu berkas gambar. Pratinjau hanya tampil untuk Anda — tidak dibagikan publik."
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpenUnggah(false)}>
              Batal
            </Button>
            <Button disabled={!unggahPeserta || !unggahJenis || !unggahFile} onClick={simpanDokumen}>
              Simpan Dokumen
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
