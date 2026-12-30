import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertTriangle, ArrowRight, Check, Clock3, Plus, WandSparkles } from "lucide-react";
import { useMemo, useState } from "react";

import { DataTable, type DataTableColumn } from "@/components/common/data-table";
import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { SelectField, TextField } from "@/components/common/form-fields";
import { KEPESERTAAN_PROGRAM_DEMO, PROGRAM_OPERASIONAL, SESI_OPERASIONAL_DEMO, TEMPLATE_OPERASIONAL, TENAGA_OPERASIONAL, type JenisAktivitasTemplate, type KepesertaanProgram, type ProgramOperasional, type SesiOperasional, type TemplateOperasional } from "@/data/operasional";
import { PESERTA_DAFTAR_DEMO } from "@/data/demo";
import { useOperationalDemo } from "@/hooks/use-operational-demo";
import { buatSnapshotTarif, cekKonflikJadwal } from "@/lib/operasional";
import { formatIDR } from "@/lib/format";

const DURATIONS = ["3", "7", "14", "30"];

export function EnrollmentPage() {
  const [enrollments, setEnrollments] = useOperationalDemo<KepesertaanProgram[]>("enrollments", KEPESERTAAN_PROGRAM_DEMO);
  const [sessions, setSessions] = useOperationalDemo<SesiOperasional[]>("sessions", SESI_OPERASIONAL_DEMO);
  const [templates] = useOperationalDemo<TemplateOperasional[]>("templates", TEMPLATE_OPERASIONAL);
  const [programs] = useOperationalDemo<ProgramOperasional[]>("program", PROGRAM_OPERASIONAL);
  const [participantId, setParticipantId] = useState(PESERTA_DAFTAR_DEMO.find((p) => p.programAktif === "—")?.id ?? PESERTA_DAFTAR_DEMO[0]?.id ?? "");
  const [programCode, setProgramCode] = useState("DLC1");
  const [advisorId, setAdvisorId] = useState("SDM-01");
  const [pendampingId, setPendampingId] = useState("SDM-04");
  const [date, setDate] = useState("2026-11-16");
  const [duration, setDuration] = useState("30");
  const [templateId, setTemplateId] = useState("TPL-MINGGUAN-DRAFT");
  const [location, setLocation] = useState("Bandung — perlu konfirmasi");
  const [dayPreference, setDayPreference] = useState("Senin");
  const [timePreference, setTimePreference] = useState("09:00");
  const [proposalId, setProposalId] = useState<string | null>(null);
  const [reviewed, setReviewed] = useState(false);
  const [editSession, setEditSession] = useState<SesiOperasional | null>(null);
  const [editDate, setEditDate] = useState("");
  const [editStart, setEditStart] = useState("");
  const [editReason, setEditReason] = useState("");

  const participant = PESERTA_DAFTAR_DEMO.find((row) => row.id === participantId);
  const program = programs.find((row) => row.kode === programCode);
  const template = templates.find((row) => row.id === templateId);
  const advisor = TENAGA_OPERASIONAL.find((row) => row.id === advisorId && row.jenis === "Advisor");
  const pendamping = TENAGA_OPERASIONAL.find((row) => row.id === pendampingId && row.jenis === "Pendamping");
  const proposedEnrollment = enrollments.find((row) => row.id === proposalId);
  const proposedSessions = sessions.filter((row) => row.id.startsWith(`${proposalId ?? "__none__"}-`));
  const primaryTemplate = template?.aktivitas.filter((activity) => activity.jenis === "Konsultasi Online" || activity.jenis === "Konsultasi Offline") ?? [];

  function makeProposal() {
    if (!participant || !program || !template || !advisor || !pendamping || template.status !== "DRAFT") return;
    const membershipId = `KP-SIM-${Date.now().toString().slice(-6)}`;
    const enrollment: KepesertaanProgram = {
      id: membershipId,
      pesertaId: participant.id,
      namaPeserta: participant.namaKtp,
      programKode: program.kode,
      programNama: program.nama,
      snapshotTarif: buatSnapshotTarif(program),
      tanggalMulai: date,
      tanggalBerakhir: addDays(date, Number(program.kode === "DLI" ? duration : 30)),
      advisorId,
      pendampingId,
      status: "Draft",
      statusPembayaran: "Belum Lunas",
      jadwalDisetujui: false,
      catatan: "Rancangan simulasi; tarif dan template menunggu persetujuan.",
    };
    const sessionsForProposal: SesiOperasional[] = [];
    let dayIndex = 0;
    for (const activity of primaryTemplate) {
      const count = Math.min(activity.kuota, 12);
      for (let occurrence = 0; occurrence < count; occurrence += 1) {
        const scheduledDate = addDays(date, dayIndex * (activity.frekuensi.includes("minggu") ? 1 : 7));
        const startHour = Number(timePreference.slice(0, 2)) + (activity.jenis === "Konsultasi Offline" ? 2 : 0);
        const starts = `${String(startHour % 24).padStart(2, "0")}:${timePreference.slice(3, 5)}`;
        const endHour = Number(starts.slice(0, 2)) + (activity.durasiMenit ?? 60) / 60;
        const ends = `${String(Math.floor(endHour) % 24).padStart(2, "0")}:${String((Number(starts.slice(3, 5)) + ((activity.durasiMenit ?? 60) % 60)) % 60).padStart(2, "0")}`;
        sessionsForProposal.push({
          id: `${membershipId}-${sessionsForProposal.length + 1}`,
          tanggal: scheduledDate,
          mulai: starts,
          selesai: ends,
          jenis: activity.jenis as JenisAktivitasTemplate,
          pesertaId: participant.id,
          namaPeserta: participant.namaKtp,
          tenagaIds: [advisorId, ...(activity.jenis === "Konsultasi Offline" ? [pendampingId] : [])],
          lokasi: activity.jenis === "Konsultasi Offline" ? location : "Online",
          metode: activity.jenis === "Konsultasi Offline" ? "Offline" : "Online",
          ...(activity.jenis === "Konsultasi Online" ? { platform: "Platform belum dipilih" } : {}),
          statusJadwal: "Rancangan",
          statusSesi: "Belum Dimulai",
        });
        dayIndex += 1;
      }
    }
    setEnrollments((current) => [enrollment, ...current]);
    setSessions((current) => [...sessionsForProposal, ...current]);
    setProposalId(membershipId);
    setReviewed(false);
  }

  function updateSession(session: SesiOperasional) {
    if (!editDate || !editStart || !editReason.trim()) return;
    const updated: SesiOperasional = {
      ...session,
      tanggal: editDate,
      mulai: editStart,
      selesai: `${String((Number(editStart.slice(0, 2)) + 1) % 24).padStart(2, "0")}:${editStart.slice(3, 5)}`,
      alasanPerubahan: editReason.trim(),
      statusJadwal: "Rancangan",
    };
    setSessions((current) => current.map((row) => row.id === session.id ? updated : row));
    setEditSession(null);
    setReviewed(false);
  }

  function requestApproval() {
    if (!proposedEnrollment || !reviewed || proposedSessions.length === 0) return;
    setEnrollments((current) => current.map((row) => row.id === proposedEnrollment.id ? { ...row, status: "Menunggu Konfirmasi", catatan: "Rancangan diajukan untuk persetujuan admin dan konfirmasi pihak terkait." } : row));
    setProposalId(null);
  }

  const proposalColumns: DataTableColumn<SesiOperasional>[] = [
    { key: "date", header: "Tanggal", render: (row) => row.tanggal },
    { key: "time", header: "Jam", render: (row) => `${row.mulai}–${row.selesai}` },
    { key: "activity", header: "Aktivitas", render: (row) => row.jenis },
    { key: "people", header: "Tenaga", render: (row) => row.tenagaIds.map((id) => TENAGA_OPERASIONAL.find((person) => person.id === id)?.nama ?? id).join(", ") },
    { key: "place", header: "Lokasi", render: (row) => row.lokasi },
    { key: "conflict", header: "Pemeriksaan", render: (row) => { const conflicts = cekKonflikJadwal(row, sessions.filter((item) => item.id !== row.id)); return conflicts.length ? <span className="text-xs text-destructive">{conflicts.length} konflik: {conflicts.map((item) => item.jenis).join(", ")}</span> : <StatusBadge status="Tidak ada konflik" tone="success" />; } },
    { key: "edit", header: "Aksi", render: (row) => <Button size="sm" variant="outline" onClick={() => { setEditSession(row); setEditDate(row.tanggal); setEditStart(row.mulai); setEditReason(""); }}>Ubah</Button> },
  ];

  const programOptions = programs.map((item) => ({ value: item.kode, label: `${item.kode} — ${item.nama}` }));
  const availableAdvisor = TENAGA_OPERASIONAL.filter((row) => row.jenis === "Advisor");
  const availablePendamping = TENAGA_OPERASIONAL.filter((row) => row.jenis === "Pendamping");

  return <div className="mx-auto max-w-6xl space-y-5">
    <PageHeader title="Pendaftaran Program Peserta" stage={3} description="Pilih Peserta, program, tenaga, dan preferensi untuk membuat rancangan Program Peserta serta jadwal. Tarif usulan dan template DRAFT tidak dapat diaktifkan." actions={<Button asChild size="sm" variant="outline"><Link to="/program/aktif">Lihat kepesertaan</Link></Button>} />
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1.15fr)_minmax(300px,0.85fr)]">
      <section className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2"><SelectField label="Pilih Peserta" value={participantId} onChange={setParticipantId} options={PESERTA_DAFTAR_DEMO.map((row) => ({ value: row.id, label: `${row.namaKtp} · ${row.id}` }))} /><SelectField label="Program" value={programCode} onChange={setProgramCode} options={programOptions} /><SelectField label="Advisor" value={advisorId} onChange={setAdvisorId} options={availableAdvisor.map((row) => ({ value: row.id, label: row.nama }))} /><SelectField label="Pendamping" value={pendampingId} onChange={setPendampingId} options={availablePendamping.map((row) => ({ value: row.id, label: row.nama }))} /><TextField label="Tanggal mulai" value={date} onChange={setDate} type="date" /><SelectField label="Durasi DLI" value={duration} onChange={setDuration} options={DURATIONS.map((value) => ({ value, label: `${value} hari` }))} hint="Pilihan durasi digunakan untuk DLI; DLC mengikuti konfigurasi yang disetujui." /><SelectField label="Template sesi" value={templateId} onChange={setTemplateId} options={templates.filter((item) => item.programKode === programCode || item.id === "TPL-MINGGUAN-DRAFT").map((item) => ({ value: item.id, label: `${item.nama} — ${item.status}` }))} /><SelectField label="Preferensi hari" value={dayPreference} onChange={setDayPreference} options={["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"].map((value) => ({ value, label: value }))} /><TextField label="Preferensi jam mulai" value={timePreference} onChange={setTimePreference} type="time" /><SelectField label="Cabang / lokasi" value={location} onChange={setLocation} options={[{ value: "Bandung — perlu konfirmasi", label: "Bandung — perlu konfirmasi" }, { value: "Jakarta Utara — perlu konfirmasi", label: "Jakarta Utara — perlu konfirmasi" }, { value: "Lokasi DLI — belum ditetapkan", label: "Lokasi DLI — belum ditetapkan" }]} /></div>
        {participant ? <div className="border-t pt-4"><h2 className="text-sm font-semibold">Ringkasan Peserta</h2><p className="mt-1 text-sm">{participant.namaKtp} · {participant.id} · {participant.cabang}</p><div className="mt-2 flex flex-wrap gap-2"><StatusBadge status={participant.statusAsesmen} /><StatusBadge status={participant.status} /></div></div> : null}
      </section>
      <section className="space-y-5 xl:border-l xl:pl-6">
        {program ? <div><h2 className="text-sm font-semibold">Harga dan ketentuan</h2><div className="mt-3 space-y-2 border-y py-3 text-sm">{[["Program", program.nama], ["Kategori", program.kategori], ["Tarif normal", program.tarifNormal == null ? "Belum ditetapkan" : formatIDR(program.tarifNormal)], ["Tarif promo", program.tarifPromo == null ? "—" : formatIDR(program.tarifPromo)], ["Metode pembayaran", program.metodePembayaran], ["Status persetujuan", program.status]].map(([label, value]) => <div key={label} className="flex justify-between gap-3"><span className="text-muted-foreground">{label}</span><span className="text-right">{value}</span></div>)}</div><p className="mt-2 flex items-center gap-2 text-xs text-warning"><AlertTriangle className="size-4 shrink-0" />Harga belum disetujui; ini bukan penawaran aktif.</p></div> : null}
        {template ? <div><h2 className="text-sm font-semibold">Kuota aktivitas template</h2><p className="my-2 text-xs text-muted-foreground">{template.keterangan}</p><ul className="space-y-2">{template.aktivitas.map((activity) => <li key={activity.jenis} className="flex items-center justify-between gap-3 border-b pb-2 text-sm"><span>{activity.jenis}</span><span className="whitespace-nowrap text-muted-foreground">{activity.kuota} · {activity.frekuensi}</span></li>)}</ul><StatusBadge status={template.status} className="mt-3" /></div> : null}
        <div className="border-t pt-4"><Button onClick={makeProposal} disabled={!participant || !program || !template || !advisor || !pendamping}><WandSparkles /> Buat rancangan jadwal</Button><p className="mt-2 text-xs text-muted-foreground">Rancangan tidak otomatis menjadi jadwal final atau mengaktifkan program.</p></div>
      </section>
    </div>
    {proposedEnrollment ? <section className="space-y-4 border-t pt-5"><div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-base font-semibold">Rancangan {proposedEnrollment.id}</h2><p className="text-xs text-muted-foreground">Snapshot tarif: {proposedEnrollment.snapshotTarif.normal == null ? "Belum ditetapkan" : formatIDR(proposedEnrollment.snapshotTarif.normal)} · {proposedEnrollment.snapshotTarif.versi}</p><p className="mt-1 text-xs text-muted-foreground">Preferensi: {dayPreference} pukul {timePreference} · Status program terpisah dari status pembayaran.</p></div><StatusBadge status="Rancangan" /></div><div className="flex flex-wrap gap-2 text-xs text-muted-foreground"><span className="inline-flex items-center gap-1"><Clock3 className="size-3" />Rancangan hasil template DRAFT</span><span>Durasi {proposedEnrollment.programKode === "DLI" ? duration : "sesuai template"} hari</span></div><DataTable rows={proposedSessions} columns={proposalColumns} rowKey={(row) => row.id} pageSize={8} emptyTitle="Belum ada sesi yang dihasilkan" emptyDescription="Template ini tidak memiliki aktivitas konsultasi terjadwal." />{proposedSessions.some((row) => cekKonflikJadwal(row, sessions.filter((item) => item.id !== row.id)).length > 0) ? <p className="flex items-center gap-2 text-sm text-destructive"><AlertTriangle className="size-4" />Ada konflik tenaga, Peserta, atau lokasi; ubah jadwal sebelum diajukan.</p> : <p className="flex items-center gap-2 text-sm text-success"><Check className="size-4" />Tidak ada konflik terhadap jadwal simulasi yang tersedia.</p>}<label className="flex items-start gap-2 text-sm"><input type="checkbox" checked={reviewed} onChange={(event) => setReviewed(event.target.checked)} className="mt-0.5 size-4 accent-primary" /><span>Saya telah meninjau rancangan dan bersedia mengajukannya untuk persetujuan. Ini belum membuat jadwal final.</span></label><div className="flex flex-wrap gap-2"><Button variant="outline" onClick={() => setReviewed(false)}>Mulai ulang peninjauan</Button><Button disabled={!reviewed || proposedSessions.length === 0 || proposedSessions.some((row) => cekKonflikJadwal(row, sessions.filter((item) => item.id !== row.id)).length > 0)} onClick={requestApproval}>Ajukan untuk persetujuan <ArrowRight /></Button></div></section> : null}
    <Dialog open={editSession !== null} onOpenChange={(open) => !open && setEditSession(null)}><DialogContent className="sm:max-w-md"><DialogHeader><DialogTitle>Ubah rancangan sesi</DialogTitle><DialogDescription>Alasan perubahan dicatat bersama jadwal simulasi.</DialogDescription></DialogHeader><div className="space-y-4"><TextField label="Tanggal baru" value={editDate} onChange={setEditDate} type="date" /><TextField label="Jam mulai" value={editStart} onChange={setEditStart} type="time" /><TextField label="Alasan perubahan" value={editReason} onChange={setEditReason} required /></div><DialogFooter><Button variant="outline" onClick={() => setEditSession(null)}>Batal</Button><Button disabled={!editDate || !editStart || !editReason.trim()} onClick={() => editSession && updateSession(editSession)}>Simpan perubahan simulasi</Button></DialogFooter></DialogContent></Dialog>
  </div>;
}

export function EnrollmentListPage() {
  const [enrollments] = useOperationalDemo<KepesertaanProgram[]>("enrollments", KEPESERTAAN_PROGRAM_DEMO);
  const [sessions] = useOperationalDemo<SesiOperasional[]>("sessions", SESI_OPERASIONAL_DEMO);
  const columns: DataTableColumn<KepesertaanProgram>[] = [
    { key: "id", header: "No. Kepesertaan", render: (row) => <span className="font-mono text-xs">{row.id}</span> },
    { key: "peserta", header: "Peserta", render: (row) => <Button asChild variant="link" size="sm" className="h-auto px-0"><Link to="/peserta/detail" search={{ id: row.pesertaId }}>{row.namaPeserta}</Link></Button> },
    { key: "program", header: "Program", render: (row) => `${row.programKode} · ${row.programNama}` },
    { key: "tarif", header: "Snapshot Tarif", render: (row) => <span className="text-xs">{row.snapshotTarif.normal == null ? "Belum ditetapkan" : formatIDR(row.snapshotTarif.normal)}<br />{row.snapshotTarif.versi}</span> },
    { key: "advisor", header: "Advisor / Pendamping", render: (row) => `${TENAGA_OPERASIONAL.find((person) => person.id === row.advisorId)?.nama ?? "—"} / ${TENAGA_OPERASIONAL.find((person) => person.id === row.pendampingId)?.nama ?? "—"}` },
    { key: "status", header: "Status Program", render: (row) => <StatusBadge status={row.status} /> },
    { key: "payment", header: "Pembayaran", render: (row) => <StatusBadge status={row.statusPembayaran} /> },
    { key: "detail", header: "Aksi", render: (row) => <Button asChild size="sm" variant="outline"><Link to="/program/kepesertaan/$id" params={{ id: row.id }}>Detail</Link></Button> },
  ];
  return <div className="mx-auto max-w-6xl space-y-5"><PageHeader title="Program Peserta" stage={3} description="Status program dan status pembayaran ditampilkan secara terpisah. Harga pada riwayat kepesertaan adalah snapshot simulasi." actions={<Button asChild size="sm"><Link to="/program/pendaftaran"><Plus /> Daftarkan ke Program</Link></Button>} /><DataTable rows={enrollments} columns={columns} rowKey={(row) => row.id} searchText={(row) => `${row.id} ${row.namaPeserta} ${row.programKode} ${row.programNama}`} searchPlaceholder="Cari peserta atau program…" pageSize={8} /></div>;
}

export function EnrollmentDetailPage({ id }: { id: string }) {
  const [enrollments, setEnrollments] = useOperationalDemo<KepesertaanProgram[]>("enrollments", KEPESERTAAN_PROGRAM_DEMO);
  const [sessions] = useOperationalDemo<SesiOperasional[]>("sessions", SESI_OPERASIONAL_DEMO);
  const [programs] = useOperationalDemo<ProgramOperasional[]>("program", PROGRAM_OPERASIONAL);
  const [templates] = useOperationalDemo<TemplateOperasional[]>("templates", TEMPLATE_OPERASIONAL);
  const enrollment = enrollments.find((row) => row.id === id);
  if (!enrollment) return <div className="mx-auto max-w-6xl space-y-4"><PageHeader title="Detail Kepesertaan Program" stage={3} description="Kepesertaan tidak ditemukan pada data simulasi browser ini." /><Button asChild variant="outline"><Link to="/program/aktif">Kembali</Link></Button></div>;
  const enrollmentSessions = sessions.filter((row) => row.id.startsWith(`${enrollment.id}-`));
  const currentProgram = programs.find((row) => row.kode === enrollment.programKode);
  const currentTemplate = templates.find((row) => row.programKode === enrollment.programKode);
  const asesmenTerverifikasi = PESERTA_DAFTAR_DEMO.find((row) => row.id === enrollment.pesertaId)?.statusAsesmen === "Terverifikasi";
  const canActivate = Boolean(currentProgram && currentTemplate && currentProgram.status === "Aktif" && currentTemplate.status === "Disetujui" && asesmenTerverifikasi && enrollment.jadwalDisetujui && !["Dibatalkan", "Aktif", "Selesai"].includes(enrollment.status));
  return <div className="mx-auto max-w-6xl space-y-5"><PageHeader title="Detail Kepesertaan Program" stage={3} description={`${enrollment.id} · Data simulasi browser.`} actions={<Button asChild variant="outline"><Link to="/program/aktif">Kembali ke Program Peserta</Link></Button>} /><div className="grid gap-8 md:grid-cols-2"><section className="space-y-3"><h2 className="text-sm font-semibold">Ringkasan</h2>{[["Peserta", enrollment.namaPeserta], ["Program", enrollment.programNama], ["Versi tarif", enrollment.snapshotTarif.versi], ["Tarif normal snapshot", enrollment.snapshotTarif.normal == null ? "Belum ditetapkan" : formatIDR(enrollment.snapshotTarif.normal)], ["Tarif promo snapshot", enrollment.snapshotTarif.promo == null ? "—" : formatIDR(enrollment.snapshotTarif.promo)], ["Tanggal mulai / akhir", `${enrollment.tanggalMulai} / ${enrollment.tanggalBerakhir}`], ["Advisor", TENAGA_OPERASIONAL.find((row) => row.id === enrollment.advisorId)?.nama ?? "—"], ["Pendamping", TENAGA_OPERASIONAL.find((row) => row.id === enrollment.pendampingId)?.nama ?? "—"]].map(([label, value]) => <div key={label} className="flex justify-between gap-3 border-b pb-2 text-sm"><span className="text-muted-foreground">{label}</span><span className="text-right">{value}</span></div>)}<div className="flex items-center justify-between border-b py-2 text-sm"><span>Status Program</span><StatusBadge status={enrollment.status} /></div><div className="flex items-center justify-between border-b py-2 text-sm"><span>Status Pembayaran</span><StatusBadge status={enrollment.statusPembayaran} /></div><p className="text-xs text-muted-foreground">{enrollment.catatan}</p></section><section className="space-y-3"><h2 className="text-sm font-semibold">Rencana jadwal · {enrollmentSessions.length} sesi</h2>{enrollmentSessions.length ? enrollmentSessions.map((session) => <div key={session.id} className="flex items-start justify-between gap-3 border-b pb-2 text-sm"><div><p className="font-medium">{session.jenis}</p><p className="text-xs text-muted-foreground">{session.tanggal} · {session.mulai} · {session.lokasi}</p></div><StatusBadge status={session.statusJadwal} /></div>) : <p className="text-sm text-muted-foreground">Belum ada sesi rancangan.</p>}<div className="border-l-2 border-warning pl-3 text-xs text-muted-foreground">Aktivasi memerlukan tarif aktif, template disetujui, asesmen terverifikasi, dan jadwal disetujui admin.</div><Button disabled={!canActivate} onClick={() => setEnrollments((current) => current.map((row) => row.id === enrollment.id ? { ...row, status: "Aktif", jadwalDisetujui: true } : row))}>Aktifkan Program Peserta</Button>{!canActivate ? <p className="text-xs text-muted-foreground">Belum memenuhi syarat persetujuan; tombol aktivasi dinonaktifkan.</p> : null}</section></div></div>;
}

function addDays(date: string, days: number) {
  const result = new Date(`${date}T12:00:00`);
  result.setDate(result.getDate() + days);
  return result.toISOString().slice(0, 10);
}