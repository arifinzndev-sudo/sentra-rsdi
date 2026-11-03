import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, UserPlus } from "lucide-react";
import { useMemo, useState } from "react";

import {
  PESERTA_DAFTAR_DEMO,
  type PesertaDaftarDemo,
  type StatusAsesmen,
  type StatusPeserta,
} from "@/data/demo";
import { cariDuplikatPendaftaran, JENIS_KELAMIN_OPTIONS, waValid } from "@/lib/asesmen";
import { formatTanggalSingkat } from "@/lib/format";
import { DataTable, type DataTableColumn, type DataTableFilter } from "@/components/common/data-table";
import { SelectField, TextField } from "@/components/common/form-fields";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/peserta/daftar")({
  head: () => ({
    meta: [
      { title: "Daftar Peserta · Sentra RSDI" },
      {
        name: "description",
        content:
          "Daftar Peserta Sentra RSDI dengan pencarian, filter, pencegahan duplikasi, penambahan Peserta, dan tautan ke detail peserta. Data simulasi.",
      },
      { property: "og:title", content: "Daftar Peserta · Sentra RSDI" },
      {
        property: "og:description",
        content:
          "Daftar Peserta Sentra RSDI dengan pencarian, filter, pencegahan duplikasi, penambahan Peserta, dan tautan ke detail peserta. Data simulasi.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: DaftarPesertaPage,
});

const STATUS_PESERTA_OPTIONS: StatusPeserta[] = ["Aktif", "Asesmen", "Menunggu", "Selesai"];
const CABANG_OPTIONS = [
  { value: "Bandung", label: "Bandung" },
  { value: "Jakarta Utara", label: "Jakarta Utara" },
];

function DaftarPesertaPage() {
  const [rows, setRows] = useState<PesertaDaftarDemo[]>(PESERTA_DAFTAR_DEMO);
  const [filterAsesmen, setFilterAsesmen] = useState("semua");
  const [filterStatus, setFilterStatus] = useState("semua");
  const [filterProgram, setFilterProgram] = useState("semua");

  // Dialog tambah peserta
  const [openTambah, setOpenTambah] = useState(false);
  const [formNama, setFormNama] = useState("");
  const [formWa, setFormWa] = useState("");
  const [formTglLahir, setFormTglLahir] = useState("");
  const [formJk, setFormJk] = useState("");
  const [formCabang, setFormCabang] = useState("Bandung");

  // Dialog edit peserta
  const [editTarget, setEditTarget] = useState<PesertaDaftarDemo | null>(null);
  const [editWa, setEditWa] = useState("");
  const [editStatus, setEditStatus] = useState<StatusPeserta>("Aktif");
  const [editProgram, setEditProgram] = useState("");

  const programOptions = useMemo(
    () => Array.from(new Set(rows.map((r) => r.programAktif).filter((p) => p !== "—"))),
    [rows],
  );
  const statusAsesmenOptions = useMemo(
    () => Array.from(new Set(rows.map((r) => r.statusAsesmen))),
    [rows],
  );

  const duplikat = useMemo(
    () =>
      openTambah
        ? cariDuplikatPendaftaran(
            { namaKtp: formNama, wa: formWa, tglLahir: formTglLahir || undefined },
            rows,
          )
        : [],
    [openTambah, formNama, formWa, formTglLahir, rows],
  );
  const formWaValid = waValid(formWa);
  const formSiapSimpan =
    formNama.trim() && formWaValid && formTglLahir && formJk && duplikat.length === 0;

  function bukaTambah() {
    setFormNama("");
    setFormWa("");
    setFormTglLahir("");
    setFormJk("");
    setFormCabang("Bandung");
    setOpenTambah(true);
  }

  function simpanPesertaBaru() {
    if (!formSiapSimpan) return;
    const kodeCabang = formCabang === "Bandung" ? "BDG" : "JKT";
    const nomorBerikutnya =
      rows.reduce((maks, r) => Math.max(maks, Number(r.id.split("-")[2]) || 0), 0) + 1;
    const baru: PesertaDaftarDemo = {
      id: `PST-${kodeCabang}-${String(nomorBerikutnya).padStart(4, "0")}`,
      namaKtp: formNama.trim(),
      wa: formWa.trim(),
      jenisKelamin: formJk as PesertaDaftarDemo["jenisKelamin"],
      tglLahir: formTglLahir,
      tglPendaftaran: new Date().toISOString().slice(0, 10),
      statusAsesmen: "Belum Mulai" as StatusAsesmen,
      programAktif: "—",
      advisor: "—",
      pendamping: "—",
      status: "Menunggu",
      cabang: formCabang,
      usia: hitungUsia(formTglLahir),
    };
    setRows((prev) => [baru, ...prev]);
    setOpenTambah(false);
  }

  function bukaEdit(row: PesertaDaftarDemo) {
    setEditTarget(row);
    setEditWa(row.wa);
    setEditStatus(row.status);
    setEditProgram(row.programAktif);
  }

  function simpanEdit() {
    if (!editTarget) return;
    setRows((prev) =>
      prev.map((r) =>
        r.id === editTarget.id
          ? { ...r, wa: editWa.trim() || r.wa, status: editStatus, programAktif: editProgram }
          : r,
      ),
    );
    setEditTarget(null);
  }

  const filters: DataTableFilter<PesertaDaftarDemo>[] = [
    {
      key: "asesmen",
      label: "Status Asesmen",
      options: statusAsesmenOptions,
      accessor: (r) => r.statusAsesmen,
      value: filterAsesmen,
      onChange: setFilterAsesmen,
    },
    {
      key: "status",
      label: "Status Peserta",
      options: [...STATUS_PESERTA_OPTIONS],
      accessor: (r) => r.status,
      value: filterStatus,
      onChange: setFilterStatus,
    },
    {
      key: "program",
      label: "Program",
      options: programOptions,
      accessor: (r) => r.programAktif,
      value: filterProgram,
      onChange: setFilterProgram,
    },
  ];

  const columns: DataTableColumn<PesertaDaftarDemo>[] = [
    {
      key: "id",
      header: "No. Peserta",
      render: (r) => <span className="font-mono text-xs">{r.id}</span>,
    },
    {
      key: "nama",
      header: "Nama Sesuai KTP",
      render: (r) => (
        <Link to="/peserta/detail" search={{ id: r.id }} className="font-medium hover:text-primary hover:underline">
          {r.namaKtp}
        </Link>
      ),
    },
    { key: "wa", header: "WhatsApp", render: (r) => <span className="whitespace-nowrap">{r.wa}</span> },
    { key: "jk", header: "J. Kelamin", render: (r) => <span className="whitespace-nowrap text-xs">{r.jenisKelamin}</span> },
    {
      key: "daftar",
      header: "Tgl Daftar",
      render: (r) => <span className="whitespace-nowrap text-xs">{formatTanggalSingkat(r.tglPendaftaran)}</span>,
    },
    {
      key: "asesmen",
      header: "Status Asesmen",
      render: (r) => <StatusBadge status={r.statusAsesmen} />,
    },
    {
      key: "program",
      header: "Program Aktif",
      render: (r) => <span className="max-w-52 truncate text-xs">{r.programAktif}</span>,
    },
    {
      key: "tenaga",
      header: "Advisor / Pendamping",
      render: (r) => (
        <span className="max-w-44 truncate text-xs">
          {r.advisor === "—" ? "—" : r.advisor}
          {r.pendamping !== "—" ? ` · ${r.pendamping}` : ""}
        </span>
      ),
    },
    { key: "status", header: "Status", render: (r) => <StatusBadge status={r.status} /> },
    {
      key: "aksi",
      header: "Aksi",
      render: (r) => (
        <div className="flex items-center gap-1">
          <Button asChild variant="ghost" size="sm" className="h-7 px-2 text-xs text-primary hover:text-primary">
            <Link to="/peserta/detail" search={{ id: r.id }}>
              Detail
            </Link>
          </Button>
          <Button variant="ghost" size="sm" className="h-7 px-2 text-xs" onClick={() => bukaEdit(r)}>
            Edit
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <PageHeader
        title="Daftar Peserta"
        description="Seluruh Peserta terdaftar dengan nomor peserta sebagai identitas utama. Data yang ditampilkan adalah data simulasi, bukan data nyata."
        stage={2}
        actions={
          <Button size="sm" onClick={bukaTambah}>
            <UserPlus className="size-4" />
            Tambah Peserta
          </Button>
        }
      />

      <DataTable
        rowKey={(r) => r.id}
        rows={rows}
        columns={columns}
        searchText={(r) => `${r.namaKtp} ${r.id} ${r.wa}`}
        searchPlaceholder="Cari nama, nomor peserta, atau WhatsApp…"
        filters={filters}
        pageSize={8}
        emptyTitle="Tidak ada peserta yang cocok"
        emptyDescription="Ubah kata kunci pencarian atau filter."
      />

      <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <ShieldCheck className="size-3.5 text-success" />
        Pencegahan duplikasi memeriksa nomor WhatsApp dan identitas (nama KTP + tanggal lahir) — nama saja tidak
        dianggap identitas. Pengeditan sesuai hak akses akan ditegakkan di backend setelah terhubung.
      </p>

      {/* Dialog: Tambah Peserta */}
      <Dialog open={openTambah} onOpenChange={setOpenTambah}>
        <DialogContent className="sm:max-w-[560px]">
          <DialogHeader>
            <DialogTitle>Tambah Peserta</DialogTitle>
            <DialogDescription>
              Pemeriksaan duplikasi berjalan otomatis saat nama, WhatsApp, dan tanggal lahir diisi.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-3 sm:grid-cols-2">
            <TextField label="Nama Lengkap Sesuai KTP" value={formNama} onChange={setFormNama} required placeholder="Contoh: Simulasi Nama Peserta" />
            <TextField
              label="Nomor WhatsApp Aktif"
              value={formWa}
              onChange={setFormWa}
              required
              placeholder="08xx…"
              hint="Format 08… atau +62…"
              error={formWa && !formWaValid ? "Nomor WhatsApp belum valid." : undefined}
            />
            <div className="space-y-1.5">
              <Label htmlFor="tgl-lahir-baru">
                Tanggal Lahir<span className="text-destructive"> *</span>
              </Label>
              <Input
                id="tgl-lahir-baru"
                type="date"
                value={formTglLahir}
                onChange={(e) => setFormTglLahir(e.target.value)}
              />
            </div>
            <SelectField label="Jenis Kelamin" value={formJk} onChange={setFormJk} options={JENIS_KELAMIN_OPTIONS} placeholder="Pilih…" required />
            <SelectField label="Cabang" value={formCabang} onChange={setFormCabang} options={CABANG_OPTIONS} />
          </div>

          {duplikat.length > 0 ? (
            <div className="rounded-lg border border-warning/40 bg-warning/10 px-3 py-2.5 text-sm">
              <p className="font-medium text-warning-foreground">Duplikasi terdeteksi — pendaftaran diblokir</p>
              {duplikat.map((d) => (
                <p key={d.peserta.id} className="text-xs text-muted-foreground">
                  {d.alasan}: {d.peserta.namaKtp} ({d.peserta.id})
                </p>
              ))}
            </div>
          ) : null}

          <DialogFooter>
            <Button variant="outline" onClick={() => setOpenTambah(false)}>
              Batal
            </Button>
            <Button disabled={!formSiapSimpan} onClick={simpanPesertaBaru}>
              Simpan Peserta
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Dialog: Edit Peserta */}
      <Dialog open={editTarget !== null} onOpenChange={(open) => !open && setEditTarget(null)}>
        <DialogContent className="sm:max-w-[480px]">
          <DialogHeader>
            <DialogTitle>Edit Peserta — {editTarget?.namaKtp}</DialogTitle>
            <DialogDescription>
              Perubahan terbatas pada data yang boleh diubah peran Anda. Kontrol hak akses ditegakkan di backend
              setelah terhubung; setiap perubahan akan tercatat di riwayat.
            </DialogDescription>
          </DialogHeader>
          {editTarget ? (
            <div className="space-y-3">
              <TextField label="Nomor WhatsApp Aktif" value={editWa} onChange={setEditWa} hint="Format 08… atau +62…" />
              <SelectField
                label="Status Peserta"
                value={editStatus}
                onChange={(v) => setEditStatus(v as StatusPeserta)}
                options={STATUS_PESERTA_OPTIONS.map((s) => ({ value: s, label: s }))}
              />
              <SelectField
                label="Program Aktif"
                value={editProgram}
                onChange={setEditProgram}
                options={[{ value: "—", label: "— (belum mengikuti program)" }, ...programOptions.map((p) => ({ value: p, label: p }))]}
              />
            </div>
          ) : null}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditTarget(null)}>
              Batal
            </Button>
            <Button onClick={simpanEdit}>Simpan Perubahan</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function hitungUsia(tglLahir: string): number {
  const lahir = new Date(tglLahir);
  if (Number.isNaN(lahir.getTime())) return 0;
  const kini = new Date();
  let usia = kini.getFullYear() - lahir.getFullYear();
  const bulan = kini.getMonth() - lahir.getMonth();
  if (bulan < 0 || (bulan === 0 && kini.getDate() < lahir.getDate())) usia -= 1;
  return usia;
}
