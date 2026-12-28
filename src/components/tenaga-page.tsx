import { createFileRoute, Link } from "@tanstack/react-router";
import { Camera, Plus, ShieldCheck, UserRound } from "lucide-react";
import { useMemo, useState, type ChangeEvent } from "react";

import { PageHeader } from "@/components/page-header";
import { DataTable, type DataTableColumn, type DataTableFilter } from "@/components/common/data-table";
import { SelectField, TextField } from "@/components/common/form-fields";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { TENAGA_OPERASIONAL, type JenisTenaga, type TenagaOperasional } from "@/data/operasional";
import { useOperationalDemo } from "@/hooks/use-operational-demo";

const JENIS_LAYANAN = ["Konsultasi", "Arahan online", "Pendampingan", "Monitoring", "Pengingat", "Tindak lanjut", "Pelaporan"];

export function TenagaPage({ jenis }: { jenis: JenisTenaga }) {
  const [rows, setRows] = useOperationalDemo<TenagaOperasional[]>("tenaga", TENAGA_OPERASIONAL);
  const [statusFilter, setStatusFilter] = useState("semua");
  const [cabangFilter, setCabangFilter] = useState("semua");
  const [open, setOpen] = useState(false);
  const [target, setTarget] = useState<TenagaOperasional | null>(null);
  const [nama, setNama] = useState("");
  const [cabang, setCabang] = useState("Bandung");
  const [kompetensi, setKompetensi] = useState("");
  const [layanan, setLayanan] = useState("");
  const [status, setStatus] = useState<TenagaOperasional["status"]>("Aktif");
  const [deskripsi, setDeskripsi] = useState("");
  const [wa, setWa] = useState("");
  const [email, setEmail] = useState("");
  const [tanggalBergabung, setTanggalBergabung] = useState("");
  const [foto, setFoto] = useState<string | undefined>();
  const [fotoError, setFotoError] = useState("");

  const list = useMemo(() => rows.filter((row) => row.jenis === jenis), [rows, jenis]);
  const statusOptions = useMemo(() => [...new Set(list.map((row) => row.status))], [list]);
  const cabangOptions = useMemo(() => [...new Set(list.map((row) => row.cabang))], [list]);

  function resetForm(row?: TenagaOperasional) {
    setTarget(row ?? null);
    setNama(row?.nama ?? "");
    setCabang(row?.cabang ?? "Bandung");
    setKompetensi(row?.kompetensi.join(", ") ?? "");
    setLayanan(row?.layanan.join(", ") ?? "");
    setStatus(row?.status ?? "Aktif");
    setDeskripsi(row?.deskripsi ?? "");
    setWa(row?.nomorWhatsApp ?? "");
    setEmail(row?.email ?? "");
    setTanggalBergabung(row?.tanggalBergabung ?? new Date().toISOString().slice(0, 10));
    setFoto(row?.fotoProfil);
    setFotoError("");
    setOpen(true);
  }

  function onFoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/") || file.size > 1_000_000) {
      setFotoError("Pilih berkas gambar maksimal 1 MB.");
      event.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setFoto(typeof reader.result === "string" ? reader.result : undefined);
      setFotoError("");
    };
    reader.readAsDataURL(file);
  }

  function simpan() {
    if (!nama.trim()) return;
    const next: TenagaOperasional = {
      id: target?.id ?? `${jenis === "Advisor" ? "ADV" : "PDP"}-${String(Date.now()).slice(-6)}`,
      nama: nama.trim(),
      jenis,
      status,
      cabang,
      kompetensi: kompetensi.split(",").map((value) => value.trim()).filter(Boolean),
      layanan: layanan.split(",").map((value) => value.trim()).filter(Boolean),
      deskripsi: deskripsi.trim() || "Belum ada deskripsi profil.",
      nomorWhatsApp: wa.trim() || undefined,
      email: email.trim() || undefined,
      fotoProfil: foto,
      tanggalBergabung: tanggalBergabung || new Date().toISOString().slice(0, 10),
      catatanInternal: target?.catatanInternal ?? "",
      kewenanganTerverifikasi: target?.kewenanganTerverifikasi ?? false,
      ketersediaan: target?.ketersediaan ?? [],
      penugasan: target?.penugasan ?? [],
    };
    setRows((current) => target ? current.map((row) => row.id === target.id ? next : row) : [next, ...current]);
    setOpen(false);
  }

  const filters: DataTableFilter<TenagaOperasional>[] = [
    { key: "status", label: "Status", options: statusOptions, accessor: (row) => row.status, value: statusFilter, onChange: setStatusFilter },
    { key: "cabang", label: "Cabang", options: cabangOptions, accessor: (row) => row.cabang, value: cabangFilter, onChange: setCabangFilter },
  ];
  const columns: DataTableColumn<TenagaOperasional>[] = [
    { key: "id", header: "ID", render: (row) => <span className="font-mono text-xs">{row.id}</span> },
    { key: "nama", header: "Nama", render: (row) => <div className="flex min-w-48 items-center gap-2.5"><div className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted text-xs font-semibold text-muted-foreground">{row.fotoProfil ? <img src={row.fotoProfil} alt={`Foto ${row.nama}`} className="size-full object-cover" /> : row.nama.split(" ").map((part) => part[0]).slice(0, 2).join("")}</div><span className="font-medium">{row.nama}</span></div> },
    { key: "cabang", header: "Cabang", render: (row) => row.cabang },
    { key: "kompetensi", header: "Kompetensi", render: (row) => <span className="text-xs">{row.kompetensi.join(", ")}</span> },
    { key: "penugasan", header: "Penugasan", render: (row) => `${row.penugasan.length} Peserta` },
    { key: "status", header: "Status", render: (row) => <StatusBadge status={row.status} /> },
    { key: "aksi", header: "Aksi", render: (row) => <div className="flex items-center gap-1">{jenis === "Advisor" ? <Button asChild size="sm" variant="outline"><Link to="/tenaga/advisor/$id" params={{ id: row.id }}>Detail</Link></Button> : <Button asChild size="sm" variant="outline"><Link to="/tenaga/pendamping/$id" params={{ id: row.id }}>Detail</Link></Button>}<Button size="sm" variant="ghost" onClick={() => resetForm(row)}>Edit</Button></div> },
  ];
  const judul = jenis === "Advisor" ? "Daftar Advisor" : "Daftar Pendamping";

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <PageHeader title={judul} stage={3} description={jenis === "Advisor" ? "Advisor ditugaskan untuk konsultasi sesuai kompetensi dan kewenangan yang telah diverifikasi. Data simulasi." : "Pendamping menangani pendampingan, monitoring, pengingat, arahan sesuai SOP, dan tindak lanjut. Data simulasi."} actions={<Button size="sm" onClick={() => resetForm()}><Plus /> Tambah {jenis}</Button>} />
      <div className="flex items-start gap-2 border-l-2 border-warning pl-3 text-xs text-muted-foreground"><ShieldCheck className="mt-0.5 size-4 shrink-0 text-warning" /><p>Kewenangan dan kompetensi belum diverifikasi. Jangan menetapkan kewenangan klinis berdasarkan jenis tenaga saja.</p></div>
      <DataTable rows={list} columns={columns} rowKey={(row) => row.id} searchText={(row) => `${row.id} ${row.nama} ${row.cabang} ${row.kompetensi.join(" ")}`} searchPlaceholder={`Cari ${jenis.toLowerCase()}…`} filters={filters} pageSize={8} emptyTitle={`Belum ada ${jenis.toLowerCase()}`} emptyDescription="Ubah filter atau tambahkan data simulasi." />
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader><DialogTitle>{target ? `Edit ${jenis}` : `Tambah ${jenis}`}</DialogTitle><DialogDescription>Data disimpan di peramban ini saja. Kontak opsional sengaja kosong pada data contoh.</DialogDescription></DialogHeader>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2"><Label htmlFor="foto-tenaga">Foto profil</Label><div className="flex items-center gap-3"><div className="flex size-14 items-center justify-center overflow-hidden rounded-full bg-muted text-muted-foreground">{foto ? <img src={foto} alt="Pratinjau foto profil" className="size-full object-cover" /> : <UserRound className="size-6" />}</div><Input id="foto-tenaga" type="file" accept="image/*" onChange={onFoto} className="max-w-sm" /><Camera className="size-4 text-muted-foreground" /></div>{fotoError ? <p className="text-xs text-destructive">{fotoError}</p> : null}</div>
            <TextField label="Nama lengkap" value={nama} onChange={setNama} required />
            <SelectField label="Jenis tenaga" value={jenis} onChange={() => undefined} options={[{ value: jenis, label: jenis }]} />
            <TextField label="Nomor WhatsApp (opsional)" value={wa} onChange={setWa} placeholder="Belum diisi" />
            <TextField label="Email (opsional)" value={email} onChange={setEmail} type="email" placeholder="Belum diisi" />
            <TextField label="Kompetensi" value={kompetensi} onChange={setKompetensi} hint="Pisahkan dengan koma; perlu diverifikasi." />
            <TextField label="Jenis layanan" value={layanan} onChange={setLayanan} hint="Pisahkan dengan koma; jangan diasumsikan sebagai kewenangan." />
            <SelectField label="Cabang / area kerja" value={cabang} onChange={setCabang} options={[{ value: "Bandung", label: "Bandung" }, { value: "Jakarta Utara", label: "Jakarta Utara" }, { value: "Lintas cabang", label: "Lintas cabang" }]} />
            <SelectField label="Status" value={status} onChange={(value) => setStatus(value as TenagaOperasional["status"])} options={["Aktif", "Nonaktif", "Cuti"].map((value) => ({ value, label: value }))} />
            <TextField label="Tanggal bergabung" value={tanggalBergabung} onChange={setTanggalBergabung} type="date" />
            <div className="sm:col-span-2"><TextField label="Deskripsi profil" value={deskripsi} onChange={setDeskripsi} placeholder="Ringkasan profil" /></div>
          </div>
          <DialogFooter><Button variant="outline" onClick={() => setOpen(false)}>Batal</Button><Button disabled={!nama.trim()} onClick={simpan}>Simpan {jenis}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export function TenagaDetailPage({ jenis, id }: { jenis: JenisTenaga; id: string }) {
  const [rows] = useOperationalDemo<TenagaOperasional[]>("tenaga", TENAGA_OPERASIONAL);
  const tenaga = rows.find((row) => row.id === id && row.jenis === jenis);
  const judul = jenis === "Advisor" ? "Detail Advisor" : "Detail Pendamping";
  if (!tenaga) {
    return <div className="mx-auto max-w-6xl space-y-4"><PageHeader title={judul} stage={3} description="Tenaga tidak ditemukan dalam data simulasi browser ini." /><Button asChild variant="outline"><Link to={jenis === "Advisor" ? "/tenaga/advisor" : "/tenaga/pendamping"}>Kembali ke daftar</Link></Button></div>;
  }
  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <PageHeader title={judul} stage={3} description={`ID ${tenaga.id} · Data simulasi, bukan data kepegawaian terverifikasi.`} actions={<Button asChild variant="outline"><Link to={jenis === "Advisor" ? "/tenaga/advisor" : "/tenaga/pendamping"}>Kembali ke daftar</Link></Button>} />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(300px,0.7fr)]">
        <section className="space-y-5">
          <div className="flex items-center gap-4 border-b pb-5"><div className="flex size-16 items-center justify-center overflow-hidden rounded-full bg-muted text-lg font-semibold text-muted-foreground">{tenaga.fotoProfil ? <img src={tenaga.fotoProfil} alt={`Foto ${tenaga.nama}`} className="size-full object-cover" /> : tenaga.nama.split(" ").map((part) => part[0]).slice(0, 2).join("")}</div><div><h2 className="text-lg font-semibold">{tenaga.nama}</h2><p className="text-sm text-muted-foreground">{jenis} · {tenaga.cabang}</p><StatusBadge status={tenaga.status} className="mt-2" /></div></div>
          <div className="grid gap-4 sm:grid-cols-2">{[
            ["Kompetensi", tenaga.kompetensi.join(", ")], ["Layanan", tenaga.layanan.join(", ")], ["Nomor WhatsApp", tenaga.nomorWhatsApp ?? "Belum diisi"], ["Email", tenaga.email ?? "Belum diisi"], ["Tanggal Bergabung", tenaga.tanggalBergabung], ["Deskripsi", tenaga.deskripsi],
          ].map(([label, value]) => <div key={label} className="border-b pb-3"><p className="text-xs text-muted-foreground">{label}</p><p className="mt-1 text-sm">{value}</p></div>)}</div>
          <p className="flex items-start gap-2 border-l-2 border-warning pl-3 text-xs text-muted-foreground"><ShieldCheck className="mt-0.5 size-4 shrink-0 text-warning" />Kewenangan layanan belum diverifikasi RSDI. Jenis Advisor/Pendamping tidak otomatis menetapkan kewenangan klinis.</p>
        </section>
        <section className="space-y-6 border-t pt-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
          <div><h3 className="mb-3 text-sm font-semibold">Ketersediaan mingguan</h3>{tenaga.ketersediaan.length ? <ul className="space-y-2">{tenaga.ketersediaan.map((slot) => <li key={slot.hari} className="flex justify-between gap-3 border-b pb-2 text-sm"><span>{slot.hari}</span><span className="text-muted-foreground">{slot.mulai}–{slot.selesai}</span></li>)}</ul> : <p className="text-sm text-muted-foreground">Belum diatur.</p>}</div>
          <div><h3 className="mb-3 text-sm font-semibold">Riwayat penugasan</h3>{tenaga.penugasan.length ? <ul className="space-y-3">{tenaga.penugasan.map((assignment) => <li key={assignment.pesertaId} className="border-b pb-2"><Link to="/peserta/detail" search={{ id: assignment.pesertaId }} className="text-sm font-medium hover:underline">{assignment.pesertaId}</Link><p className="text-xs text-muted-foreground">{assignment.program} · {assignment.status}</p></li>)}</ul> : <p className="text-sm text-muted-foreground">Belum ada penugasan simulasi.</p>}</div>
          <Button asChild variant="outline" size="sm"><Link to="/tenaga/ketersediaan">Atur kalender ketersediaan</Link></Button>
        </section>
      </div>
    </div>
  );
}