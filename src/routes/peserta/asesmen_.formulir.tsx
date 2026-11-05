import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CircleCheck, Info, Save, Send, ShieldAlert } from "lucide-react";
import { useEffect, useState } from "react";

import {
  ASESMEN_AWAL_DEMO,
  PESERTA_DAFTAR_DEMO,
  type StatusAsesmen,
} from "@/data/demo";
import {
  asesmenFormValuesKosong,
  cariDuplikatPendaftaran,
  GOL_DARAH_OPTIONS,
  JENIS_KELAMIN_OPTIONS,
  kelengkapanAsesmen,
  SUMBER_DATA_OPTIONS,
  TEKS_TIDAK_TAHU_OBAT,
  tampilkanDaftarObat,
  tampilkanFotoLuka,
  validasiKelompok,
  type AsesmenFormValues,
  type StatusUnggahan,
} from "@/lib/asesmen";
import { FileUploadField, type MetaUnggahan } from "@/components/common/file-upload";
import { SelectField, TextField } from "@/components/common/form-fields";
import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const Route = createFileRoute("/peserta/asesmen_/formulir")({
  validateSearch: (search: Record<string, unknown>) => ({
    peserta: typeof search['peserta'] === "string" ? search['peserta'] : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Formulir Asesmen Awal · Sentra RSDI" },
      {
        name: "description",
        content:
          "Formulir asesmen awal Peserta bertahap: identitas, data fisik, riwayat diabetes, dan unggahan gula darah dengan validasi. Data simulasi.",
      },
      { property: "og:title", content: "Formulir Asesmen Awal · Sentra RSDI" },
      {
        property: "og:description",
        content:
          "Formulir asesmen awal Peserta bertahap: identitas, data fisik, riwayat diabetes, dan unggahan gula darah dengan validasi. Data simulasi.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: FormulirAsesmenPage,
});

type KunciFile = "fotoLuka" | "gdp" | "gd2j" | "gds";

const LANGKAH = [
  { nomor: 1, judul: "Identitas & Kontak" },
  { nomor: 2, judul: "Data Fisik" },
  { nomor: 3, judul: "Riwayat & Kondisi" },
  { nomor: 4, judul: "Dokumen Gula Darah" },
  { nomor: 5, judul: "Ringkasan" },
];

const JAWABAN_YA_TIDAK = [
  { value: "Ya", label: "Ya" },
  { value: "Tidak", label: "Tidak" },
];

function kunciDraft(pesertaId: string): string {
  return `sentra-rsdi:draft-asesmen:${pesertaId}`;
}

function waktuKini(): string {
  const kini = new Date();
  return `${kini.toISOString().slice(0, 10)} ${String(kini.getHours()).padStart(2, "0")}.${String(kini.getMinutes()).padStart(2, "0")}`;
}

function FormulirAsesmenPage() {
  const pesertaDariUrl = Route.useSearch({ select: (s) => s['peserta'] });
  const [pesertaId, setPesertaId] = useState(pesertaDariUrl ?? "");
  const [values, setValues] = useState<AsesmenFormValues>(asesmenFormValuesKosong);
  const [files, setFiles] = useState<Record<KunciFile, File | null>>({ fotoLuka: null, gdp: null, gd2j: null, gds: null });
  const [metas, setMetas] = useState<Record<KunciFile, MetaUnggahan | null>>({ fotoLuka: null, gdp: null, gd2j: null, gds: null });
  const [demoUnggahan, setDemoUnggahan] = useState<StatusUnggahan>({ fotoLuka: false, gdp: false, gd2j: false, gds: false });
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [draftWaktu, setDraftWaktu] = useState<string | null>(null);
  const [dariDraft, setDariDraft] = useState(false);
  const [terkirim, setTerkirim] = useState(false);

  const peserta = PESERTA_DAFTAR_DEMO.find((p) => p.id === pesertaId);
  const unggahan: StatusUnggahan = {
    fotoLuka: files.fotoLuka !== null || demoUnggahan.fotoLuka,
    gdp: files.gdp !== null || demoUnggahan.gdp,
    gd2j: files.gd2j !== null || demoUnggahan.gd2j,
    gds: files.gds !== null || demoUnggahan.gds,
  };
  const kelengkapan = kelengkapanAsesmen(values, unggahan);

  // Muat data peserta, asesmen tersimpan (demo), dan draft peramban saat peserta berganti.
  useEffect(() => {
    if (!pesertaId) return;
    const awal = asesmenFormValuesKosong();
    let next = awal;
    const data = PESERTA_DAFTAR_DEMO.find((p) => p.id === pesertaId);
    if (data) {
      next = { ...awal, namaKtp: data.namaKtp, wa: data.wa, jenisKelamin: data.jenisKelamin, tglLahir: data.tglLahir };
    }
    const demo = ASESMEN_AWAL_DEMO.find((a) => a.pesertaId === pesertaId);
    if (demo) {
      next = {
        ...next,
        alamat: demo.kelompok1.alamat,
        tempatLahir: demo.kelompok1.tempatLahir,
        pekerjaan: demo.kelompok1.pekerjaan,
        golDarah: demo.kelompok1.golDarah,
        beratKg: demo.kelompok2.beratKg ? String(demo.kelompok2.beratKg) : "",
        tinggiCm: demo.kelompok2.tinggiCm ? String(demo.kelompok2.tinggiCm) : "",
        tdSistolik: demo.kelompok2.tdSistolik ? String(demo.kelompok2.tdSistolik) : "",
        tdDiastolik: demo.kelompok2.tdDiastolik ? String(demo.kelompok2.tdDiastolik) : "",
        waktuPengukuran: demo.kelompok2.waktuPengukuran,
        sumberData: demo.kelompok2.sumberData,
        tahunDiabetes: demo.kelompok3.tahunDiabetes ? String(demo.kelompok3.tahunDiabetes) : "",
        alatCekSendiri: demo.kelompok3.alatCekSendiri ? "Ya" : "Tidak",
        vegetarian: demo.kelompok3.vegetarian ? "Ya" : "Tidak",
        keluhan: demo.kelompok3.keluhan,
        lukaSaatIni: demo.kelompok3.lukaSaatIni ? "Ya" : "Tidak",
        konsumsiObat: demo.kelompok3.konsumsiObat ? "Ya" : "Tidak",
        daftarObat: demo.kelompok3.daftarObat,
      };
      setDemoUnggahan(demo.unggahan);
    } else {
      setDemoUnggahan({ fotoLuka: false, gdp: false, gd2j: false, gds: false });
    }
    let dariDraftLokal = false;
    try {
      const mentah = localStorage.getItem(kunciDraft(pesertaId));
      if (mentah) {
        const draft = JSON.parse(mentah) as { values?: Partial<AsesmenFormValues>; disimpan?: string };
        if (draft.values) {
          next = { ...next, ...draft.values };
          dariDraftLokal = true;
          setDraftWaktu(draft.disimpan ?? null);
        }
      }
    } catch {
      // Draft korup diabaikan; formulir tetap terbuka.
    }
    setValues(next);
    setFiles({ fotoLuka: null, gdp: null, gd2j: null, gds: null });
    setMetas({ fotoLuka: null, gdp: null, gd2j: null, gds: null });
    setDariDraft(dariDraftLokal);
    setStep(1);
    setErrors({});
    setTerkirim(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pesertaId]);

  function ubah<K extends keyof AsesmenFormValues>(kunci: K, nilai: AsesmenFormValues[K]) {
    setValues((prev) => ({ ...prev, [kunci]: nilai }));
    setErrors((prev) => {
      if (!prev[kunci as string]) return prev;
      const salin = { ...prev };
      delete salin[kunci as string];
      return salin;
    });
  }

  function terimaFile(kunci: KunciFile, file: File | null) {
    setFiles((prev) => ({ ...prev, [kunci]: file }));
    if (file) {
      setMetas((prev) => ({
        ...prev,
        [kunci]: { namaFile: file.name, ukuranKb: Math.max(1, Math.round(file.size / 1024)), waktuUnggah: waktuKini(), pengunggah: "Admin Sistem (simulasi)" },
      }));
      setErrors((prev) => {
        const salin = { ...prev };
        delete salin[kunci];
        return salin;
      });
    }
  }

  function lanjut() {
    if (step >= 5) return;
    const errs: Record<string, string> = step <= 3 ? validasiKelompok(step as 1 | 2 | 3, values, unggahan) : {};
    if (step === 1) {
      const duplikat = cariDuplikatPendaftaran(
        { namaKtp: values.namaKtp, wa: values.wa, tglLahir: values.tglLahir || undefined },
        PESERTA_DAFTAR_DEMO.filter((p) => p.id !== pesertaId),
      );
      const pertama = duplikat[0];
      if (pertama) {
        errs['wa'] = `Nomor WhatsApp sudah terdaftar untuk ${pertama.peserta.id} (${pertama.alasan}).`;
      }
    }
    if (step === 3 && tampilkanFotoLuka(values) && errs['fotoLuka'] === undefined && !unggahan.fotoLuka) {
      errs['fotoLuka'] = "Foto luka terbaru wajib diunggah karena keluhan luka dijawab Ya.";
    }
    if (step === 4) {
      if (!unggahan.gdp) errs['gdp'] = "Foto GDP wajib diunggah sesuai formulir asesmen yang disepakati.";
      if (!unggahan.gd2j) errs['gd2j'] = "Foto gula darah 2 jam setelah makan wajib diunggah.";
      if (!unggahan.gds) errs['gds'] = "Foto gula darah sewaktu wajib diunggah.";
    }
    setErrors(errs);
    if (Object.keys(errs).length === 0) setStep(step + 1);
  }

  function simpanDraft() {
    if (!pesertaId) return;
    const waktu = waktuKini();
    try {
      localStorage.setItem(kunciDraft(pesertaId), JSON.stringify({ values, disimpan: waktu }));
    } catch {
      // Penyimpanan peramban tidak tersedia; draft tetap hidup di memori halaman.
    }
    setDraftWaktu(waktu);
    setDariDraft(true);
  }

  function kirim() {
    if (kelengkapan.length > 0 || !pesertaId) return;
    simpanDraft();
    setTerkirim(true);
  }

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <PageHeader
        title="Formulir Asesmen Awal"
        description="Formulir bertahap dengan validasi wajib, unggahan dokumen, dan ringkasan sebelum dikirim. Draft dapat disimpan dan dilanjutkan (simulasi peramban)."
        stage={2}
      />

      <Card>
        <CardContent className="grid gap-3 p-4 sm:grid-cols-[minmax(0,280px)_minmax(0,1fr)] sm:items-center">
          <SelectField
            label="Peserta"
            value={pesertaId}
            onChange={setPesertaId}
            options={PESERTA_DAFTAR_DEMO.map((p) => ({ value: p.id, label: `${p.namaKtp} (${p.id})` }))}
            placeholder="Pilih peserta…"
          />
          <div className="space-y-1 text-sm text-muted-foreground">
            {peserta ? (
              <p>
                Status asesmen saat ini: <StatusBadge status={peserta.statusAsesmen} /> · cabang {peserta.cabang}
              </p>
            ) : (
              <p>Pilih Peserta untuk mengisi atau melengkapi asesmen awal.</p>
            )}
            {dariDraft && draftWaktu ? <p className="text-xs">Draft tersimpan {draftWaktu} WIB (simulasi peramban).</p> : null}
          </div>
        </CardContent>
      </Card>

      {terkirim ? (
        <Card className="border-success/40 bg-success/10">
          <CardContent className="flex items-start gap-2.5 p-4 text-sm">
            <CircleCheck className="mt-0.5 size-4 shrink-0 text-success" />
            <div>
              <p className="font-medium text-success-foreground">Formulir terkirim — status: Menunggu Verifikasi</p>
              <p className="text-xs text-muted-foreground">
                Pada simulasi ini status berlaku di halaman. Setelah backend terhubung, pengiriman tersimpan,
                tercatat pengisinya, dan diverifikasi tenaga berwenang sebelum status Terverifikasi.
              </p>
            </div>
          </CardContent>
        </Card>
      ) : null}

      {/* Indikator langkah */}
      <div className="flex flex-wrap items-center gap-2">
        {LANGKAH.map((l) => (
          <button
            key={l.nomor}
            type="button"
            onClick={() => l.nomor < step && setStep(l.nomor)}
            disabled={l.nomor > step}
            className={
              l.nomor === step
                ? "rounded-full border border-primary bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground"
                : l.nomor < step
                  ? "cursor-pointer rounded-full border border-border bg-muted px-3 py-1 text-xs text-foreground"
                  : "rounded-full border border-dashed border-border px-3 py-1 text-xs text-muted-foreground"
            }
          >
            {l.nomor}. {l.judul}
          </button>
        ))}
      </div>

      {pesertaId === "" ? (
        <Card className="border-dashed">
          <CardContent className="flex h-32 items-center justify-center text-sm text-muted-foreground">
            Formulir akan terbuka setelah Peserta dipilih.
          </CardContent>
        </Card>
      ) : step === 1 ? (
        <KelompokIdentitas values={values} errors={errors} ubah={ubah} />
      ) : step === 2 ? (
        <KelompokFisik values={values} errors={errors} ubah={ubah} />
      ) : step === 3 ? (
        <KelompokRiwayat
          values={values}
          errors={errors}
          ubah={ubah}
          fileFotoLuka={files.fotoLuka}
          metaFotoLuka={metas.fotoLuka}
          onFileFotoLuka={(file) => terimaFile("fotoLuka", file)}
        />
      ) : step === 4 ? (
        <KelompokDokumen
          files={files}
          metas={metas}
          demoUnggahan={demoUnggahan}
          errors={errors}
          onFile={(kunci, file) => terimaFile(kunci, file)}
        />
      ) : (
        <KelompokRingkasan values={values} unggahan={unggahan} kelengkapan={kelengkapan} />
      )}

      {/* Navigasi formulir */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Button variant="outline" disabled={step === 1 || pesertaId === ""} onClick={() => setStep(step - 1)}>
          <ArrowLeft className="size-4" />
          Sebelumnya
        </Button>
        <div className="flex items-center gap-2">
          <Button variant="secondary" disabled={pesertaId === ""} onClick={simpanDraft}>
            <Save className="size-4" />
            Simpan Draft
          </Button>
          {step < 5 ? (
            <Button disabled={pesertaId === ""} onClick={lanjut}>
              Lanjut
              <ArrowRight className="size-4" />
            </Button>
          ) : (
            <Button disabled={kelengkapan.length > 0 || terkirim || pesertaId === ""} onClick={kirim}>
              <Send className="size-4" />
              Kirim untuk Verifikasi
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

type UbahFn = <K extends keyof AsesmenFormValues>(kunci: K, nilai: AsesmenFormValues[K]) => void;

function KelompokIdentitas({ values, errors, ubah }: { values: AsesmenFormValues; errors: Record<string, string>; ubah: UbahFn }) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Kelompok 1 — Identitas dan Kontak</CardTitle>
        <p className="text-xs text-muted-foreground">Nomor peserta menjadi identitas utama; nama KTP dilengkapi nomor WhatsApp aktif.</p>
      </CardHeader>
      <CardContent className="grid gap-3 sm:grid-cols-2">
        <TextField label="Nama Lengkap Sesuai KTP" value={values.namaKtp} onChange={(v) => ubah("namaKtp", v)} required error={errors['namaKtp']} />
        <TextField
          label="Nomor WhatsApp Aktif"
          value={values.wa}
          onChange={(v) => ubah("wa", v)}
          required
          hint="Format 08… atau +62…"
          error={errors['wa']}
        />
        <SelectField label="Jenis Kelamin" value={values.jenisKelamin} onChange={(v) => ubah("jenisKelamin", v)} options={JENIS_KELAMIN_OPTIONS} placeholder="Pilih…" required error={errors['jenisKelamin']} />
        <TextField label="Alamat Domisili" value={values.alamat} onChange={(v) => ubah("alamat", v)} required error={errors['alamat']} />
        <TextField label="Tempat Lahir" value={values.tempatLahir} onChange={(v) => ubah("tempatLahir", v)} />
        <TextField label="Tanggal Lahir" type="date" value={values.tglLahir} onChange={(v) => ubah("tglLahir", v)} />
        <TextField label="Pekerjaan" value={values.pekerjaan} onChange={(v) => ubah("pekerjaan", v)} />
        <SelectField
          label="Golongan Darah"
          value={values.golDarah}
          onChange={(v) => ubah("golDarah", v)}
          options={GOL_DARAH_OPTIONS.map((g) => ({ value: g, label: g }))}
          placeholder="Pilih…"
          hint='"Tidak diketahui" tersedia bila Peserta tidak mengetahui golongan darahnya.'
        />
      </CardContent>
    </Card>
  );
}

function KelompokFisik({ values, errors, ubah }: { values: AsesmenFormValues; errors: Record<string, string>; ubah: UbahFn }) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Kelompok 2 — Data Fisik dan Pengukuran Awal</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <TextField label="Berat Badan (kg)" type="number" value={values.beratKg} onChange={(v) => ubah("beratKg", v)} hint="Angka, satuan kg" error={errors['beratKg']} />
          <TextField label="Tinggi Badan (cm)" type="number" value={values.tinggiCm} onChange={(v) => ubah("tinggiCm", v)} hint="Angka, satuan cm" error={errors['tinggiCm']} />
          <TextField label="Tekanan Darah — Sistolik (mmHg)" type="number" value={values.tdSistolik} onChange={(v) => ubah("tdSistolik", v)} error={errors['tekananDarah']} />
          <TextField label="Tekanan Darah — Diastolik (mmHg)" type="number" value={values.tdDiastolik} onChange={(v) => ubah("tdDiastolik", v)} error={errors['tekananDarah']} />
          <TextField label="Waktu Pengukuran" type="datetime-local" value={values.waktuPengukuran} onChange={(v) => ubah("waktuPengukuran", v)} hint="Bila tersedia" />
          <SelectField
            label="Sumber Data"
            value={values.sumberData}
            onChange={(v) => ubah("sumberData", v)}
            options={SUMBER_DATA_OPTIONS.map((s) => ({ value: s, label: s }))}
          />
        </div>
        <div className="flex items-start gap-2.5 rounded-lg border border-info/30 bg-info/5 px-3 py-2.5 text-sm">
          <Info className="mt-0.5 size-4 shrink-0 text-info" />
          <p className="leading-relaxed">
            Nilai yang diisi sendiri oleh Peserta <strong>tidak dianggap pengukuran tenaga yang telah diverifikasi</strong>.
            Verifikasi dilakukan tenaga berwenang setelah backend terhubung.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

function KelompokRiwayat({
  values,
  errors,
  ubah,
  fileFotoLuka,
  metaFotoLuka,
  onFileFotoLuka,
}: {
  values: AsesmenFormValues;
  errors: Record<string, string>;
  ubah: UbahFn;
  fileFotoLuka: File | null;
  metaFotoLuka: MetaUnggahan | null;
  onFileFotoLuka: (file: File | null) => void;
}) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Kelompok 3 — Riwayat Diabetes dan Kondisi Saat Ini</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <TextField label="Mengalami Diabetes Sejak Tahun" type="number" value={values.tahunDiabetes} onChange={(v) => ubah("tahunDiabetes", v)} hint="Contoh: 2019" />
          <SelectField label="Memiliki Alat Cek Gula Darah Sendiri?" value={values.alatCekSendiri} onChange={(v) => ubah("alatCekSendiri", v)} options={JAWABAN_YA_TIDAK} placeholder="Pilih…" />
          <SelectField label="Apakah Vegetarian?" value={values.vegetarian} onChange={(v) => ubah("vegetarian", v)} options={JAWABAN_YA_TIDAK} placeholder="Pilih…" />
          <SelectField label="Saat Ini Mengonsumsi Obat atau Insulin?" value={values.konsumsiObat} onChange={(v) => ubah("konsumsiObat", v)} options={JAWABAN_YA_TIDAK} placeholder="Pilih…" />
          <SelectField label="Saat Ini Memiliki Luka (termasuk Gangren)?" value={values.lukaSaatIni} onChange={(v) => ubah("lukaSaatIni", v)} options={JAWABAN_YA_TIDAK} placeholder="Pilih…" />
          <TextField label="Keluhan/Sakit yang Dirasakan Saat Ini" value={values.keluhan} onChange={(v) => ubah("keluhan", v)} placeholder="Tuliskan keluhan, boleh dikosongkan" />
        </div>

        {tampilkanFotoLuka(values) ? (
          <FileUploadField
            label="17. Upload Foto Luka Terbaru"
            required
            hint="Ditampilkan karena keluhan luka dijawab Ya."
            file={fileFotoLuka}
            meta={metaFotoLuka ?? undefined}
            onChange={onFileFotoLuka}
            error={errors['fotoLuka']}
          />
        ) : null}

        {tampilkanDaftarObat(values) ? (
          <div className="space-y-1.5">
            <TextField
              label="19. Obat/Insulin yang Saat Ini Digunakan"
              value={values.daftarObat}
              onChange={(v) => ubah("daftarObat", v)}
              placeholder="Tuliskan bila diketahui"
              hint="Peserta tidak wajib mengetahui nama obat."
              error={errors['daftarObat']}
            />
            <Button type="button" variant="outline" size="sm" onClick={() => ubah("daftarObat", TEKS_TIDAK_TAHU_OBAT)}>
              Isi "{TEKS_TIDAK_TAHU_OBAT}"
            </Button>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}

function KelompokDokumen({
  files,
  metas,
  demoUnggahan,
  errors,
  onFile,
}: {
  files: Record<KunciFile, File | null>;
  metas: Record<KunciFile, MetaUnggahan | null>;
  demoUnggahan: StatusUnggahan;
  errors: Record<string, string>;
  onFile: (kunci: KunciFile, file: File | null) => void;
}) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Kelompok 4 — Dokumentasi Hasil Pemeriksaan Gula Darah</CardTitle>
        <p className="text-xs text-muted-foreground">
          Ketiga foto wajib sesuai formulir asesmen yang disepakati. Foto yang diunggah Peserta adalah dokumen
          belum terverifikasi sampai ditinjau tenaga berwenang.
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {demoUnggahan.gdp || demoUnggahan.gd2j || demoUnggahan.gds ? (
          <p className="rounded-lg border border-info/30 bg-info/5 px-3 py-2 text-xs text-muted-foreground">
            Dokumen demo untuk Peserta ini sudah tercatat tersimpan; unggah ulang untuk menggantinya pada simulasi ini.
          </p>
        ) : null}
        <FileUploadField
          label="20. Foto GDP — Gula Darah Puasa"
          required
          hint="Pemeriksaan setelah puasa minimal 8 jam."
          file={files.gdp}
          meta={metas.gdp ?? undefined}
          onChange={(file) => onFile("gdp", file)}
          error={errors['gdp']}
        />
        <FileUploadField
          label="21. Foto Gula Darah 2 Jam Setelah Makan"
          required
          hint="Diuji 2 jam setelah makan utama."
          file={files.gd2j}
          meta={metas.gd2j ?? undefined}
          onChange={(file) => onFile("gd2j", file)}
          error={errors['gd2j']}
        />
        <FileUploadField
          label="22. Foto Gula Darah Sewaktu"
          required
          hint="Diuji kapan saja, tanpa puasa."
          file={files.gds}
          meta={metas.gds ?? undefined}
          onChange={(file) => onFile("gds", file)}
          error={errors['gds']}
        />
        <div className="flex items-start gap-2.5 rounded-lg border border-warning/30 bg-warning/5 px-3 py-2.5 text-sm">
          <ShieldAlert className="mt-0.5 size-4 shrink-0 text-warning" />
          <p className="leading-relaxed">
            Berkas disimpan privat (tidak publik), dibatasi per peran. Selama backend belum terhubung, berkas hanya
            dipegang sementara di peramban dan ditandai Data Simulasi.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

function KelompokRingkasan({
  values,
  unggahan,
  kelengkapan,
}: {
  values: AsesmenFormValues;
  unggahan: StatusUnggahan;
  kelengkapan: string[];
}) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Kelompok 5 — Ringkasan Sebelum Dikirim</CardTitle>
        <p className="text-xs text-muted-foreground">Periksa jawaban sebelum mengirim. Formulir wajib lengkap agar bisa dikirim untuk verifikasi.</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <Ringkas label="Nama Sesuai KTP" nilai={values.namaKtp || "—"} />
          <Ringkas label="Nomor WhatsApp" nilai={values.wa || "—"} />
          <Ringkas label="Jenis Kelamin" nilai={values.jenisKelamin || "—"} />
          <Ringkas label="Alamat Domisili" nilai={values.alamat || "—"} />
          <Ringkas label="Berat / Tinggi" nilai={values.beratKg ? `${values.beratKg} kg / ${values.tinggiCm} cm` : "—"} />
          <Ringkas label="Tekanan Darah" nilai={values.tdSistolik ? `${values.tdSistolik}/${values.tdDiastolik} mmHg` : "—"} />
          <Ringkas label="Sumber Data Pengukuran" nilai={values.sumberData} />
          <Ringkas label="Diabetes Sejak" nilai={values.tahunDiabetes || "—"} />
          <Ringkas label="Keluhan Saat Ini" nilai={values.keluhan || "—"} />
          <Ringkas label="Luka Saat Ini" nilai={values.lukaSaatIni || "—"} />
          <Ringkas label="Obat/Insulin" nilai={values.konsumsiObat === "Ya" ? values.daftarObat || "—" : "Tidak"} />
          <Ringkas
            label="Dokumen Gula Darah"
            nilai={`GDP ${unggahan.gdp ? "✔" : "✖"} · 2 Jam PP ${unggahan.gd2j ? "✔" : "✖"} · Sewaktu ${unggahan.gds ? "✔" : "✖"}`}
          />
        </div>

        {kelengkapan.length > 0 ? (
          <div className="rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-3 text-sm">
            <p className="font-medium text-destructive-foreground">Belum dapat dikirim — bagian berikut harus dilengkapi:</p>
            <ul className="mt-1.5 list-inside list-disc space-y-1 text-xs text-muted-foreground">
              {kelengkapan.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="rounded-lg border border-success/30 bg-success/10 px-3 py-2.5 text-sm text-success-foreground">
            Seluruh bagian wajib sudah terisi. Formulir akan dikirim dengan status <strong>Menunggu Verifikasi</strong>.
          </p>
        )}

        <p className="flex items-start gap-2 text-xs text-muted-foreground">
          <Info className="mt-0.5 size-3.5 shrink-0" />
          Tindak lanjut klinis tidak dibuat otomatis dari jawaban formulir; aturannya dikonfigurasi setelah
          disetujui Penanggung Jawab Klinis RSDI. Pengisi formulir dan waktu pencatatan tercatat setelah backend
          terhubung (saat ini: Admin Sistem, waktu peramban).
        </p>
      </CardContent>
    </Card>
  );
}

function Ringkas({ label, nilai }: { label: string; nilai: string }) {
  return (
    <div className="rounded-lg border border-border/70 px-3 py-2">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-0.5 text-sm font-medium leading-snug">{nilai}</p>
    </div>
  );
}
