import { CalendarClock, Plus, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";

import { DataTable, type DataTableColumn } from "@/components/common/data-table";
import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { SelectField, TextField } from "@/components/common/form-fields";
import { TENAGA_OPERASIONAL, type JenisTenaga, type TenagaOperasional } from "@/data/operasional";
import { useOperationalDemo } from "@/hooks/use-operational-demo";

type SlotPengecualian = { id: string; tenagaId: string; tanggal: string; mulai: string; selesai: string; alasan: string };

export function AvailabilityPage() {
  const [tenaga, setTenaga] = useOperationalDemo<TenagaOperasional[]>("tenaga", TENAGA_OPERASIONAL);
  const [exception, setException] = useOperationalDemo<SlotPengecualian[]>("tenaga-exceptions", []);
  const [jenis, setJenis] = useState("semua");
  const [selected, setSelected] = useState(tenaga[0]?.id ?? "");
  const [open, setOpen] = useState(false);
  const [hari, setHari] = useState("Senin");
  const [mulai, setMulai] = useState("09:00");
  const [selesai, setSelesai] = useState("17:00");
  const [tanggal, setTanggal] = useState("");
  const [alasan, setAlasan] = useState("");
  const tenagaTerpilih = tenaga.find((row) => row.id === selected) ?? tenaga[0];
  const pilihanTenaga = useMemo(() => tenaga.filter((row) => jenis === "semua" || row.jenis === jenis), [tenaga, jenis]);
  const columns: DataTableColumn<SlotPengecualian>[] = [
    { key: "tenaga", header: "Tenaga", render: (row) => tenaga.find((person) => person.id === row.tenagaId)?.nama ?? row.tenagaId },
    { key: "tanggal", header: "Tanggal", render: (row) => row.tanggal },
    { key: "jam", header: "Waktu", render: (row) => `${row.mulai}–${row.selesai}` },
    { key: "alasan", header: "Keterangan", render: (row) => row.alasan },
    { key: "hapus", header: "Aksi", render: (row) => <Button variant="ghost" size="icon" aria-label="Hapus waktu tidak tersedia" onClick={() => setException((current) => current.filter((entry) => entry.id !== row.id))}><Trash2 /></Button> },
  ];
  function simpan() {
    if (!selected || !tanggal || !alasan.trim() || mulai >= selesai) return;
    setException((current) => [{ id: `EX-${Date.now()}`, tenagaId: selected, tanggal, mulai, selesai, alasan: alasan.trim() }, ...current]);
    setTanggal(""); setAlasan(""); setOpen(false);
  }
  function tambahJam() {
    if (!tenagaTerpilih || mulai >= selesai) return;
    setTenaga((current) => current.map((person) => person.id !== tenagaTerpilih.id ? person : {
      ...person,
      ketersediaan: [...person.ketersediaan.filter((slot) => slot.hari !== hari), { hari, mulai, selesai }],
    }));
  }

  return <div className="mx-auto max-w-6xl space-y-5">
    <PageHeader title="Ketersediaan Tenaga" stage={3} description="Jadwal kerja mingguan dan pengecualian waktu tidak tersedia. Seluruh jadwal adalah simulasi browser ini." actions={<Button size="sm" onClick={() => setOpen(true)}><Plus /> Tambah Cuti / Waktu Tidak Tersedia</Button>} />
    <div className="grid gap-4 lg:grid-cols-[minmax(230px,0.65fr)_minmax(0,1.35fr)]">
      <section className="space-y-4 border-b pb-5 lg:border-b-0 lg:border-r lg:pr-5"><SelectField label="Jenis tenaga" value={jenis} onChange={(value) => { setJenis(value); const first = tenaga.find((person) => value === "semua" || person.jenis === value); if (first) setSelected(first.id); }} options={[{ value: "semua", label: "Semua" }, { value: "Advisor", label: "Advisor" }, { value: "Pendamping", label: "Pendamping" }]} /><SelectField label="Tenaga" value={tenagaTerpilih?.id ?? ""} onChange={setSelected} options={pilihanTenaga.map((person) => ({ value: person.id, label: `${person.nama} — ${person.jenis}` }))} />{tenagaTerpilih ? <div className="space-y-3"><div className="flex items-center gap-2"><CalendarClock className="size-4 text-primary" /><h2 className="text-sm font-semibold">Jam kerja mingguan</h2></div>{["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"].map((day) => { const slot = tenagaTerpilih.ketersediaan.find((entry) => entry.hari === day); return <div key={day} className="flex items-center justify-between gap-2 border-b pb-2 text-sm"><span>{day}</span>{slot ? <span className="text-muted-foreground">{slot.mulai}–{slot.selesai}</span> : <StatusBadge status="Tidak Aktif" />}</div>; })}<div className="grid grid-cols-3 gap-2"><SelectField label="Hari" value={hari} onChange={setHari} options={["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"].map((day) => ({ value: day, label: day }))} /><TextField label="Mulai" value={mulai} onChange={setMulai} type="time" /><TextField label="Selesai" value={selesai} onChange={setSelesai} type="time" /></div><Button size="sm" variant="outline" disabled={mulai >= selesai} onClick={tambahJam}>Simpan jam kerja simulasi</Button></div> : null}</section>
      <section className="space-y-3"><div><h2 className="text-sm font-semibold">Waktu tidak tersedia</h2><p className="mt-1 text-xs text-muted-foreground">Cuti atau pengecualian hanya menjadi catatan simulasi; tidak ada notifikasi kepada tenaga.</p></div><DataTable rows={exception.filter((row) => !tenagaTerpilih || row.tenagaId === tenagaTerpilih.id)} columns={columns} rowKey={(row) => row.id} pageSize={6} emptyTitle="Belum ada pengecualian" emptyDescription="Tambahkan cuti atau waktu tidak tersedia untuk tenaga yang dipilih." /></section>
    </div>
    <Dialog open={open} onOpenChange={setOpen}><DialogContent className="sm:max-w-lg"><DialogHeader><DialogTitle>Catat waktu tidak tersedia</DialogTitle><DialogDescription>Waktu ini belum disimpan ke server dan tidak memblokir kalender nyata.</DialogDescription></DialogHeader><div className="space-y-4"><SelectField label="Tenaga" value={selected} onChange={setSelected} options={tenaga.map((person) => ({ value: person.id, label: `${person.nama} — ${person.jenis}` }))} /><TextField label="Tanggal" value={tanggal} onChange={setTanggal} type="date" required /><div className="grid grid-cols-2 gap-3"><TextField label="Mulai" value={mulai} onChange={setMulai} type="time" /><TextField label="Selesai" value={selesai} onChange={setSelesai} type="time" /></div><TextField label="Alasan" value={alasan} onChange={setAlasan} required placeholder="Cuti, pelatihan, atau lainnya" /></div><DialogFooter><Button variant="outline" onClick={() => setOpen(false)}>Batal</Button><Button disabled={!tanggal || !alasan.trim() || mulai >= selesai} onClick={simpan}>Simpan Simulasi</Button></DialogFooter></DialogContent></Dialog>
  </div>;
}