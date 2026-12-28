import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Plus } from "lucide-react";
import { useState } from "react";

import { PageHeader } from "@/components/page-header";
import { DataTable, type DataTableColumn } from "@/components/common/data-table";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { SelectField, TextField } from "@/components/common/form-fields";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { PROGRAM_OPERASIONAL, type ProgramOperasional, type StatusPersetujuan } from "@/data/operasional";
import { formatIDR } from "@/lib/format";
import { useOperationalDemo } from "@/hooks/use-operational-demo";

export function ProgramMasterPage() {
  const [rows, setRows] = useOperationalDemo<ProgramOperasional[]>("program", PROGRAM_OPERASIONAL);
  const [open, setOpen] = useState(false);
  const [kode, setKode] = useState("");
  const [nama, setNama] = useState("");
  const [kategori, setKategori] = useState<ProgramOperasional["kategori"]>("Program");
  const [normal, setNormal] = useState("");
  const [promo, setPromo] = useState("");
  const [metode, setMetode] = useState("");
  const [durasi, setDurasi] = useState("");
  const [status, setStatus] = useState<StatusPersetujuan>("Usulan");
  const [editing, setEditing] = useState<ProgramOperasional | null>(null);

  function tambah() {
    setEditing(null); setKode(""); setNama(""); setKategori("Program"); setNormal(""); setPromo(""); setMetode(""); setDurasi(""); setStatus("Usulan"); setOpen(true);
  }
  function edit(row: ProgramOperasional) {
    setEditing(row); setKode(row.kode); setNama(row.nama); setKategori(row.kategori); setNormal(row.tarifNormal?.toString() ?? ""); setPromo(row.tarifPromo?.toString() ?? ""); setMetode(row.metodePembayaran); setDurasi(row.durasi); setStatus(row.status); setOpen(true);
  }
  function save() {
    if (!kode.trim() || !nama.trim()) return;
    const tarifNormal = normal ? Number(normal) : null;
    const tarifPromo = promo ? Number(promo) : null;
    const next: ProgramOperasional = {
      kode: kode.trim().toUpperCase(), nama: nama.trim(), kategori,
      tarifNormal: Number.isFinite(tarifNormal) ? tarifNormal : null,
      tarifPromo: Number.isFinite(tarifPromo) ? tarifPromo : null,
      metodePembayaran: metode || "Belum ditetapkan", durasi: durasi || "Belum ditetapkan",
      status, keterangan: "Data simulasi; perubahan tidak mengubah snapshot tarif historis.",
      cabang: editing?.cabang ?? ["Belum ditetapkan"], mulaiBerlaku: "Menunggu persetujuan",
      riwayatTarif: [...(editing?.riwayatTarif ?? []), { versi: `Simulasi ${new Date().toLocaleDateString("id-ID")}`, normal: Number.isFinite(tarifNormal) ? tarifNormal : null, promo: Number.isFinite(tarifPromo) ? tarifPromo : null, status }],
    };
    setRows((current) => editing ? current.map((row) => row.kode === editing.kode ? next : row) : [...current, next]);
    setOpen(false);
  }

  const columns: DataTableColumn<ProgramOperasional>[] = [
    { key: "kode", header: "Kode", render: (row) => <span className="font-mono text-xs font-semibold">{row.kode}</span> },
    { key: "nama", header: "Program", render: (row) => <div><p className="font-medium">{row.nama}</p><p className="text-xs text-muted-foreground">{row.kategori}</p></div> },
    { key: "normal", header: "Tarif Normal", render: (row) => row.tarifNormal == null ? "Belum ditetapkan" : formatIDR(row.tarifNormal) },
    { key: "promo", header: "Tarif Promo", render: (row) => row.tarifPromo == null ? "—" : formatIDR(row.tarifPromo) },
    { key: "metode", header: "Pembayaran", render: (row) => row.metodePembayaran },
    { key: "durasi", header: "Durasi", render: (row) => row.durasi },
    { key: "status", header: "Persetujuan", render: (row) => <StatusBadge status={row.status} /> },
    { key: "aksi", header: "Aksi", render: (row) => <div className="flex gap-1"><Button asChild size="sm" variant="outline"><Link to="/katalog/program/$kode" params={{ kode: row.kode }}>Detail <ArrowUpRight /></Link></Button><Button size="sm" variant="ghost" onClick={() => edit(row)}>Edit</Button></div> },
  ];

  return <div className="mx-auto max-w-6xl space-y-5">
    <PageHeader title="Master Program & Tarif" stage={3} description="Tarif awal merupakan usulan dari kebutuhan manajemen. Status Aktif tidak mengesahkan harga tanpa persetujuan nyata; data pada prototipe tetap simulasi." actions={<Button size="sm" onClick={tambah}><Plus /> Tambah Program</Button>} />
    <div className="border-l-2 border-warning pl-3 text-xs text-muted-foreground">Semua tarif awal berstatus Usulan atau Perlu Keputusan. Pembaruan master tidak mengubah snapshot tarif yang sudah tercatat.</div>
    <DataTable rows={rows} columns={columns} rowKey={(row) => row.kode} searchText={(row) => `${row.kode} ${row.nama} ${row.kategori}`} searchPlaceholder="Cari kode atau nama program…" pageSize={8} />
    <Dialog open={open} onOpenChange={setOpen}><DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl"><DialogHeader><DialogTitle>{editing ? "Edit Program" : "Tambah Program"}</DialogTitle><DialogDescription>Nilai tersimpan di browser ini sebagai simulasi.</DialogDescription></DialogHeader>
      <div className="grid gap-4 sm:grid-cols-2"><TextField label="Kode program" value={kode} onChange={setKode} required /><TextField label="Nama program" value={nama} onChange={setNama} required /><SelectField label="Kategori" value={kategori} onChange={(v) => setKategori(v as ProgramOperasional["kategori"])} options={["Program", "Program Intensif", "Konsultasi", "Edukasi", "Kemitraan"].map((v) => ({ value: v, label: v }))} /><SelectField label="Status" value={status} onChange={(v) => setStatus(v as StatusPersetujuan)} options={["Usulan", "Menunggu Persetujuan", "Aktif", "Nonaktif", "Arsip"].map((v) => ({ value: v, label: v }))} /><TextField label="Tarif normal (Rupiah)" value={normal} onChange={setNormal} type="number" /><TextField label="Tarif promo (Rupiah)" value={promo} onChange={setPromo} type="number" /><TextField label="Metode pembayaran" value={metode} onChange={setMetode} /><TextField label="Durasi" value={durasi} onChange={setDurasi} /><div className="sm:col-span-2"><Label className="text-xs text-muted-foreground">Tarif tetap memerlukan persetujuan; perubahan master tidak mengubah tarif historis.</Label></div></div>
      <DialogFooter><Button variant="outline" onClick={() => setOpen(false)}>Batal</Button><Button disabled={!kode.trim() || !nama.trim()} onClick={save}>Simpan Simulasi</Button></DialogFooter>
    </DialogContent></Dialog>
  </div>;
}

export function ProgramDetailPage({ kode }: { kode: string }) {
  const [rows] = useOperationalDemo<ProgramOperasional[]>("program", PROGRAM_OPERASIONAL);
  const program = rows.find((row) => row.kode === kode);
  if (!program) return <div className="mx-auto max-w-6xl space-y-4"><PageHeader title="Detail Program" stage={3} description="Program tidak ditemukan pada data simulasi browser ini." /><Button asChild variant="outline"><Link to="/katalog/program">Kembali ke master program</Link></Button></div>;
  return <div className="mx-auto max-w-6xl space-y-5"><PageHeader title={program.nama} stage={3} description={`${program.kode} · ${program.kategori} · Detail simulasi.`} actions={<Button asChild variant="outline"><Link to="/katalog/program">Kembali ke master program</Link></Button>} />
    <div className="grid gap-8 md:grid-cols-2"><section className="space-y-4"><h2 className="text-sm font-semibold">Ketentuan & harga</h2>{[["Status", program.status], ["Tarif normal", program.tarifNormal == null ? "Belum ditetapkan" : formatIDR(program.tarifNormal)], ["Tarif promo", program.tarifPromo == null ? "Belum ditetapkan" : formatIDR(program.tarifPromo)], ["Metode pembayaran", program.metodePembayaran], ["Durasi", program.durasi], ["Cabang", program.cabang.join(", ")], ["Berlaku mulai", program.mulaiBerlaku], ["Catatan", program.keterangan]].map(([label, value]) => <div key={label} className="flex justify-between gap-5 border-b pb-2 text-sm"><span className="text-muted-foreground">{label}</span>{label === "Status" ? <StatusBadge status={value} /> : <span className="text-right">{value}</span>}</div>)}</section>
      <section><h2 className="mb-4 text-sm font-semibold">Riwayat perubahan tarif</h2>{program.riwayatTarif.map((entry, index) => <div key={`${entry.versi}-${index}`} className="border-l-2 border-primary/30 pb-5 pl-4"><p className="text-sm font-medium">{entry.versi}</p><p className="mt-1 text-xs text-muted-foreground">Normal: {entry.normal == null ? "Belum ditetapkan" : formatIDR(entry.normal)} · Promo: {entry.promo == null ? "—" : formatIDR(entry.promo)}</p><StatusBadge status={entry.status} className="mt-2" /></div>)}</section></div>
  </div>;
}