import { useMemo, useState } from "react";
import { PageHeader } from "@/components/page-header";
import { DataTable, type DataTableColumn } from "@/components/common/data-table";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { SelectField, TextField } from "@/components/common/form-fields";
import { PROGRAM_OPERASIONAL, TEMPLATE_OPERASIONAL, type AktivitasTemplate, type JenisAktivitasTemplate, type TemplateOperasional } from "@/data/operasional";
import { useOperationalDemo } from "@/hooks/use-operational-demo";

const jenisAktivitas: JenisAktivitasTemplate[] = ["Konsultasi Online", "Konsultasi Offline", "Arahan Online", "Chat Tindak Lanjut", "Monitoring Harian", "Pendampingan", "Kelas Daring", "Evaluasi Program"];

export function TemplateProgramPage() {
  const [templates, setTemplates] = useOperationalDemo<TemplateOperasional[]>("templates", TEMPLATE_OPERASIONAL);
  const [program, setProgram] = useState("semua");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [editActivity, setEditActivity] = useState<{ templateId: string; index: number; activity: AktivitasTemplate } | null>(null);
  const [quantity, setQuantity] = useState("");
  const [frequency, setFrequency] = useState("");
  const list = useMemo(() => templates.filter((template) => program === "semua" || template.programKode === program), [templates, program]);
  const chosen = templates.find((template) => template.id === selectedId) ?? list[0];
  const columns: DataTableColumn<TemplateOperasional>[] = [
    { key: "nama", header: "Template", render: (row) => <div><p className="font-medium">{row.nama}</p><p className="text-xs text-muted-foreground">{row.programKode}</p></div> },
    { key: "status", header: "Status", render: (row) => <StatusBadge status={row.status} /> },
    { key: "aktivitas", header: "Aktivitas", render: (row) => `${row.aktivitas.length} jenis aktivitas` },
    { key: "action", header: "Aksi", render: (row) => <Button size="sm" variant="outline" onClick={() => setSelectedId(row.id)}>Kelola aktivitas</Button> },
  ];
  function updateActivity() {
    if (!editActivity) return;
    const next = { ...editActivity.activity, kuota: Math.max(0, Number(quantity) || 0), frekuensi: frequency, status: "DRAFT" as const };
    setTemplates((current) => current.map((template) => template.id !== editActivity.templateId ? template : { ...template, status: "DRAFT", aktivitas: template.aktivitas.map((activity, index) => index === editActivity.index ? next : activity) }));
    setEditActivity(null);
  }
  return <div className="mx-auto max-w-6xl space-y-5"><PageHeader title="Template Program" stage={3} description="Kuota, aktivitas, frekuensi, dan metode pelaksanaan yang dapat disesuaikan per program. Perubahan template tetap DRAFT sampai disetujui." actions={<SelectField label="Program" value={program} onChange={setProgram} options={[{ value: "semua", label: "Semua program" }, ...PROGRAM_OPERASIONAL.map((item) => ({ value: item.kode, label: `${item.kode} — ${item.nama}` }))]} />} />
    <div className="border-l-2 border-warning pl-3 text-xs text-muted-foreground">Konsultasi, arahan online, chat, monitoring, pendampingan, kelas, dan evaluasi adalah aktivitas berbeda. Angka poster hanya contoh usulan, bukan kuota otomatis DLC1/DLC2.</div>
    <DataTable rows={list} columns={columns} rowKey={(row) => row.id} searchText={(row) => `${row.nama} ${row.programKode} ${row.keterangan}`} searchPlaceholder="Cari template…" pageSize={6} />
    {chosen ? <section className="space-y-4 border-t pt-5"><div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="font-semibold">{chosen.nama}</h2><p className="mt-1 text-xs text-muted-foreground">{chosen.keterangan}</p></div><StatusBadge status={chosen.status} /></div><div className="overflow-x-auto border-y"><table className="w-full text-sm"><thead><tr className="border-b text-left text-xs text-muted-foreground">{["Aktivitas", "Kuota", "Frekuensi", "Durasi", "Metode", "Tenaga", "Paket", "Wajib", "Jadwal ulang", "Status"].map((label) => <th key={label} className="whitespace-nowrap px-3 py-2">{label}</th>)}<th className="px-3 py-2">Aksi</th></tr></thead><tbody>{chosen.aktivitas.map((activity, index) => <tr key={`${activity.jenis}-${index}`} className="border-b last:border-0"><td className="px-3 py-2 font-medium">{activity.jenis}</td><td className="px-3 py-2">{activity.kuota}</td><td className="px-3 py-2">{activity.frekuensi}</td><td className="px-3 py-2">{activity.durasiMenit ? `${activity.durasiMenit} mnt` : "Sesuai kegiatan"}</td><td className="px-3 py-2">{activity.metode}</td><td className="px-3 py-2">{activity.tenaga}</td><td className="px-3 py-2">{activity.termasukPaket ? "Ya" : "Tidak"}</td><td className="px-3 py-2">{activity.wajib ? "Ya" : "Opsional"}</td><td className="px-3 py-2">{activity.bisaJadwalUlang ? "Bisa" : "Tidak"}</td><td className="px-3 py-2"><StatusBadge status={activity.status} /></td><td className="px-3 py-2"><Button size="sm" variant="ghost" onClick={() => { setEditActivity({ templateId: chosen.id, index, activity }); setQuantity(String(activity.kuota)); setFrequency(activity.frekuensi); }}>Edit</Button></td></tr>)}</tbody></table></div><Button size="sm" variant="outline" onClick={() => setTemplates((current) => current.map((template) => template.id === chosen.id ? { ...template, status: "DRAFT" } : template))}>Tandai kembali sebagai DRAFT</Button></section> : null}
    <Dialog open={editActivity !== null} onOpenChange={(open) => !open && setEditActivity(null)}><DialogContent className="sm:max-w-md"><DialogHeader><DialogTitle>Edit aktivitas template</DialogTitle><DialogDescription>Perubahan ditandai DRAFT, belum disetujui dan belum menjadi jadwal.</DialogDescription></DialogHeader>{editActivity ? <div className="space-y-4"><TextField label="Aktivitas" value={editActivity.activity.jenis} onChange={() => undefined} /><TextField label="Jumlah kuota" value={quantity} onChange={setQuantity} type="number" /><TextField label="Frekuensi" value={frequency} onChange={setFrequency} /><SelectField label="Status" value="DRAFT" onChange={() => undefined} options={[{ value: "DRAFT", label: "DRAFT" }]} /></div> : null}<DialogFooter><Button variant="outline" onClick={() => setEditActivity(null)}>Batal</Button><Button onClick={updateActivity}>Simpan sebagai DRAFT</Button></DialogFooter></DialogContent></Dialog>
  </div>;
}