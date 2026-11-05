import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, CalendarCheck2, FileText, HeartPulse, History, Info, Lock, ReceiptText } from "lucide-react";
import { useState } from "react";

import {
  AGENDA_HARI_INI,
  ASESMEN_AWAL_DEMO,
  DOKUMEN_PESERTA_DEMO,
  PESERTA_DAFTAR_DEMO,
  PESERTA_DEMO,
  PESERTA_TINDAK_LANJUT,
  RIWAYAT_PERUBAHAN_DEMO,
  SESI_MENUNGGU_KONFIRMASI,
  TUGAS_HARI_INI,
  TRANSAKSI_DEMO,
} from "@/data/demo";
import { formatIDRShort, formatTanggal, formatTanggalSingkat } from "@/lib/format";
import { EmptyState } from "@/components/common/empty-state";
import { SelectField } from "@/components/common/form-fields";
import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const Route = createFileRoute("/peserta/detail")({
  validateSearch: (search: Record<string, unknown>) => ({
    id: typeof search['id'] === "string" ? search['id'] : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Detail & Riwayat Peserta · Sentra RSDI" },
      {
        name: "description",
        content:
          "Profil lengkap Peserta: ringkasan, asesmen awal, dokumen, program, jadwal, layanan & pesanan, monitoring, dan riwayat perubahan. Data simulasi.",
      },
      { property: "og:title", content: "Detail & Riwayat Peserta · Sentra RSDI" },
      {
        property: "og:description",
        content:
          "Profil lengkap Peserta: ringkasan, asesmen awal, dokumen, program, jadwal, layanan & pesanan, monitoring, dan riwayat perubahan. Data simulasi.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: DetailPesertaPage,
});

function DetailPesertaPage() {
  const idDariUrl = Route.useSearch({ select: (s) => s['id'] });
  const [idDipilih, setIdDipilih] = useState(idDariUrl ?? PESERTA_DAFTAR_DEMO[0].id);
  const peserta = PESERTA_DAFTAR_DEMO.find((p) => p.id === idDipilih) ?? PESERTA_DAFTAR_DEMO[0];
  const asesmen = ASESMEN_AWAL_DEMO.find((a) => a.pesertaId === peserta.id);
  const demo = PESERTA_DEMO.find((p) => p.id === peserta.id);
  const dokumen = DOKUMEN_PESERTA_DEMO.filter((d) => d.pesertaId === peserta.id);
  const transaksi = TRANSAKSI_DEMO.filter((t) => t.peserta === peserta.namaKtp);
  const jadwal = AGENDA_HARI_INI.filter((a) => a.judul.includes(peserta.namaKtp));
  const konfirmasi = SESI_MENUNGGU_KONFIRMASI.filter((s) => s.peserta === peserta.namaKtp);
  const tindakLanjut = PESERTA_TINDAK_LANJUT.filter((t) => t.id === peserta.id);
  const tugas = TUGAS_HARI_INI.filter((t) => t.judul.includes(peserta.namaKtp));
  const riwayat = RIWAYAT_PERUBAHAN_DEMO.filter((r) => r.pesertaId === peserta.id);

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <PageHeader
        title="Detail & Riwayat Peserta"
        description="Identitas utama adalah nomor peserta. Dokumen sensitif dan data klinis hanya tampil bagi peran yang berwenang; penegakan penuh menunggu backend. Data simulasi."
        stage={2}
        actions={
          <div className="flex flex-wrap gap-2">
            <Button asChild size="sm" variant="outline">
              <Link to="/peserta/asesmen_/formulir" search={{ peserta: peserta.id }}>
                Isi/Lengkapi Asesmen
              </Link>
            </Button>
            <Button asChild size="sm" variant="ghost" className="text-primary hover:text-primary">
              <Link to="/peserta/daftar">
                Daftar Peserta
                <ArrowUpRight className="size-4" />
              </Link>
            </Button>
          </div>
        }
      />

      <Card>
        <CardContent className="grid gap-3 p-4 sm:grid-cols-[minmax(0,280px)_minmax(0,1fr)] sm:items-center">
          <SelectField
            label="Pilih Peserta"
            value={peserta.id}
            onChange={setIdDipilih}
            options={PESERTA_DAFTAR_DEMO.map((p) => ({ value: p.id, label: `${p.namaKtp} (${p.id})` }))}
          />
          <div className="space-y-1 text-sm text-muted-foreground">
            <p>
              {peserta.namaKtp} · <span className="font-mono text-xs">{peserta.id}</span> · {peserta.cabang} · terdaftar{" "}
              {formatTanggalSingkat(peserta.tglPendaftaran)}
            </p>
            <div className="flex flex-wrap items-center gap-1.5">
              <StatusBadge status={peserta.status} />
              <StatusBadge status={peserta.statusAsesmen} />
              {asesmen?.perluTinjauanTenaga ? <StatusBadge status="Perlu Tinjauan" tone="warning" /> : null}
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="ringkasan">
        <TabsList className="flex-wrap">
          <TabsTrigger value="ringkasan">1. Ringkasan</TabsTrigger>
          <TabsTrigger value="asesmen">2. Asesmen Awal</TabsTrigger>
          <TabsTrigger value="dokumen">3. Dokumen</TabsTrigger>
          <TabsTrigger value="program">4. Program</TabsTrigger>
          <TabsTrigger value="jadwal">5. Jadwal</TabsTrigger>
          <TabsTrigger value="pesanan">6. Layanan & Pesanan</TabsTrigger>
          <TabsTrigger value="monitoring">7. Monitoring & Tindak Lanjut</TabsTrigger>
          <TabsTrigger value="riwayat">8. Riwayat Perubahan</TabsTrigger>
        </TabsList>

        {/* 1. Ringkasan */}
        <TabsContent value="ringkasan" className="mt-4 space-y-3">
          <div className="grid gap-3 md:grid-cols-3">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Identitas & Kontak</CardTitle>
              </CardHeader>
              <CardContent className="space-y-1.5 text-sm">
                <Baris label="No. Peserta" nilai={peserta.id} mono />
                <Baris label="Nama Sesuai KTP" nilai={peserta.namaKtp} />
                <Baris label="WhatsApp" nilai={peserta.wa} />
                <Baris label="Jenis Kelamin" nilai={peserta.jenisKelamin} />
                <Baris label="Tanggal Lahir" nilai={formatTanggalSingkat(peserta.tglLahir)} />
                <Baris label="Golongan Darah" nilai={asesmen?.kelompok1.golDarah ?? "Belum tercatat"} />
                <Baris label="Usia" nilai={`${peserta.usia} tahun`} />
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Kepesertaan</CardTitle>
              </CardHeader>
              <CardContent className="space-y-1.5 text-sm">
                <Baris label="Status Peserta" nilai={peserta.status} />
                <Baris label="Tanggal Pendaftaran" nilai={formatTanggalSingkat(peserta.tglPendaftaran)} />
                <Baris label="Cabang" nilai={peserta.cabang} />
                <Baris label="Advisor" nilai={peserta.advisor} />
                <Baris label="Pendamping" nilai={peserta.pendamping} />
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Asesmen & Program</CardTitle>
              </CardHeader>
              <CardContent className="space-y-1.5 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-muted-foreground">Status Asesmen</span>
                  <StatusBadge status={peserta.statusAsesmen} />
                </div>
                <Baris label="Program Aktif" nilai={peserta.programAktif} />
                <Baris label="Pembayaran" nilai={demo?.pembayaran ?? "—"} />
                <Button asChild size="sm" variant="outline" className="mt-2 w-full">
                  <Link to="/peserta/asesmen_/formulir" search={{ peserta: peserta.id }}>
                    Buka Formulir Asesmen
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* 2. Asesmen Awal */}
        <TabsContent value="asesmen" className="mt-4 space-y-3">
          {asesmen ? (
            <>
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge status={asesmen.status} />
                <span className="text-xs text-muted-foreground">
                  Terakhir diperbarui {asesmen.diperbarui} WIB · diisi oleh {asesmen.diisiOleh}
                </span>
                {asesmen.perluTinjauanTenaga ? <StatusBadge status="Perlu Tinjauan" tone="warning" /> : null}
              </div>
              {asesmen.catatanTinjauan ? (
                <p className="flex items-start gap-2 rounded-lg border border-warning/30 bg-warning/5 px-3 py-2.5 text-sm">
                  <Info className="mt-0.5 size-4 shrink-0 text-warning" />
                  {asesmen.catatanTinjauan}
                </p>
              ) : null}
              <div className="grid gap-3 md:grid-cols-2">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Kelompok 1 — Identitas & Kontak</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-1.5 text-sm">
                    <Baris label="Alamat Domisili" nilai={asesmen.kelompok1.alamat} />
                    <Baris label="Tempat Lahir" nilai={asesmen.kelompok1.tempatLahir} />
                    <Baris label="Pekerjaan" nilai={asesmen.kelompok1.pekerjaan} />
                    <Baris label="Golongan Darah" nilai={asesmen.kelompok1.golDarah} />
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Kelompok 2 — Data Fisik & Pengukuran</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-1.5 text-sm">
                    <Baris label="Berat / Tinggi" nilai={`${asesmen.kelompok2.beratKg || "—"} kg / ${asesmen.kelompok2.tinggiCm || "—"} cm`} />
                    <Baris
                      label="Tekanan Darah"
                      nilai={asesmen.kelompok2.tdSistolik ? `${asesmen.kelompok2.tdSistolik}/${asesmen.kelompok2.tdDiastolik} mmHg` : "Belum diisi"}
                    />
                    <Baris label="Waktu Pengukuran" nilai={asesmen.kelompok2.waktuPengukuran || "—"} />
                    <Baris label="Sumber Data" nilai={asesmen.kelompok2.sumberData} />
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Kelompok 3 — Riwayat & Kondisi Saat Ini</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-1.5 text-sm">
                    <Baris label="Diabetes Sejak" nilai={asesmen.kelompok3.tahunDiabetes ? String(asesmen.kelompok3.tahunDiabetes) : "—"} />
                    <Baris label="Alat Cek Sendiri" nilai={asesmen.kelompok3.alatCekSendiri ? "Ya" : "Tidak"} />
                    <Baris label="Vegetarian" nilai={asesmen.kelompok3.vegetarian ? "Ya" : "Tidak"} />
                    <Baris label="Keluhan" nilai={asesmen.kelompok3.keluhan || "—"} />
                    <Baris label="Luka Saat Ini" nilai={asesmen.kelompok3.lukaSaatIni ? "Ya" : "Tidak"} />
                    <Baris label="Obat/Insulin" nilai={asesmen.kelompok3.konsumsiObat ? asesmen.kelompok3.daftarObat : "Tidak"} />
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Kelompok 4 — Dokumen Gula Darah</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-1.5 text-sm">
                    <Baris label="Foto GDP" nilai={asesmen.unggahan.gdp ? "Tersimpan (menunggu verifikasi)" : "Belum diunggah"} />
                    <Baris label="Foto GD 2 Jam PP" nilai={asesmen.unggahan.gd2j ? "Tersimpan (menunggu verifikasi)" : "Belum diunggah"} />
                    <Baris label="Foto GD Sewaktu" nilai={asesmen.unggahan.gds ? "Tersimpan (menunggu verifikasi)" : "Belum diunggah"} />
                    <Baris label="Foto Luka" nilai={asesmen.unggahan.fotoLuka ? "Tersimpan" : "Tidak ada keluhan luka"} />
                    <p className="pt-1 text-xs text-muted-foreground">
                      Foto Peserta adalah dokumen belum terverifikasi — bukan hasil laboratorium resmi.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </>
          ) : (
            <EmptyState
              title="Asesmen awal belum diisi"
              description="Buka formulir asesmen untuk mengisi data Peserta ini."
              icon={FileText}
              action={
                <Button asChild size="sm">
                  <Link to="/peserta/asesmen_/formulir" search={{ peserta: peserta.id }}>
                    Isi Asesmen
                  </Link>
                </Button>
              }
            />
          )}
        </TabsContent>

        {/* 3. Dokumen */}
        <TabsContent value="dokumen" className="mt-4 space-y-3">
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Lock className="size-3.5" />
            Akses dokumen dibatasi per peran (foto luka & dokumen klinis hanya untuk Advisor, Klinis, Admin). Penegakan
            penuh ditegakkan di backend setelah terhubung.
          </p>
          {dokumen.length > 0 ? (
            <div className="overflow-x-auto rounded-xl border border-border bg-card">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/60">
                    <th className="px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">Jenis</th>
                    <th className="px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">Berkas</th>
                    <th className="px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">Diunggah</th>
                    <th className="px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">Verifikasi</th>
                    <th className="px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">Akses</th>
                  </tr>
                </thead>
                <tbody>
                  {dokumen.map((d) => (
                    <tr key={d.id} className="border-b border-border/60 last:border-0 hover:bg-muted/40">
                      <td className="px-4 py-2.5 font-medium">{d.jenis}</td>
                      <td className="px-4 py-2.5 font-mono text-xs">
                        {d.namaFile} · {d.ukuranKb} KB
                      </td>
                      <td className="px-4 py-2.5 text-xs">
                        {d.diunggah} WIB
                        <span className="block text-muted-foreground">{d.pengunggah}</span>
                      </td>
                      <td className="px-4 py-2.5">
                        <StatusBadge status={d.statusVerifikasi} />
                      </td>
                      <td className="px-4 py-2.5 text-xs text-muted-foreground">{d.akses}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <EmptyState
              title="Belum ada dokumen"
              description="Dokumen Peserta ini akan tampil di sini beserta status verifikasinya."
              icon={FileText}
              action={
                <Button asChild size="sm" variant="outline">
                  <Link to="/peserta/dokumen">Buka Dokumen Peserta</Link>
                </Button>
              }
            />
          )}
        </TabsContent>

        {/* 4. Program */}
        <TabsContent value="program" className="mt-4">
          {peserta.programAktif !== "—" ? (
            <Card>
              <CardHeader className="flex-row items-center justify-between pb-2">
                <CardTitle className="flex items-center gap-2 text-base">
                  <HeartPulse className="size-4 text-primary" />
                  {peserta.programAktif}
                </CardTitle>
                <StatusBadge status={peserta.status} />
              </CardHeader>
              <CardContent className="space-y-2">
                <Baris label="Advisor" nilai={peserta.advisor} />
                <Baris label="Pendamping" nilai={peserta.pendamping} />
                <div>
                  <div className="mb-1 flex items-center justify-between text-xs text-muted-foreground">
                    <span>Progres sesi</span>
                    <span>{demo?.progres != null ? `${demo.progres}%` : "belum tercatat"}</span>
                  </div>
                  {demo ? (
                    <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                      <div className="h-full rounded-full bg-primary" style={{ width: `${demo.progres}%` }} />
                    </div>
                  ) : null}
                </div>
                <Button asChild size="sm" variant="outline" className="mt-2">
                  <Link to="/program/aktif">Lihat Program Aktif</Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <EmptyState
              title="Belum mengikuti program"
              description="Peserta belum terdaftar pada Program Peserta mana pun."
              icon={HeartPulse}
              action={
                <Button asChild size="sm" variant="outline">
                  <Link to="/program/pendaftaran">Pendaftaran Program</Link>
                </Button>
              }
            />
          )}
        </TabsContent>

        {/* 5. Jadwal */}
        <TabsContent value="jadwal" className="mt-4 space-y-3">
          {jadwal.length > 0 || konfirmasi.length > 0 ? (
            <div className="space-y-2">
              {jadwal.map((sesi) => (
                <div key={`${sesi.jam}-${sesi.judul}`} className="flex items-center gap-3 rounded-lg border border-border/70 px-3 py-2.5">
                  <CalendarCheck2 className="size-4 text-primary" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">
                      {sesi.jam} — {sesi.judul}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {sesi.tenaga} · {sesi.lokasi}
                    </p>
                  </div>
                  <StatusBadge status={sesi.status} />
                </div>
              ))}
              {konfirmasi.map((sesi) => (
                <div key={sesi.id} className="flex items-center gap-3 rounded-lg border border-warning/40 bg-warning/5 px-3 py-2.5">
                  <CalendarCheck2 className="size-4 text-warning" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">
                      {sesi.jam} — {sesi.judul}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">Tenaga: {sesi.tenaga}</p>
                  </div>
                  <StatusBadge status={sesi.menunggu} tone="warning" />
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              title="Belum ada jadwal"
              description="Peserta ini belum memiliki sesi layanan yang dijadwalkan hari ini."
              icon={CalendarCheck2}
              action={
                <Button asChild size="sm" variant="outline">
                  <Link to="/jadwal/kalender">Kalender Layanan</Link>
                </Button>
              }
            />
          )}
        </TabsContent>

        {/* 6. Layanan & Pesanan */}
        <TabsContent value="pesanan" className="mt-4 space-y-3">
          {transaksi.length > 0 ? (
            <div className="space-y-2">
              {transaksi.map((t) => (
                <div key={t.id} className="flex items-center gap-3 rounded-lg border border-border/70 px-3 py-2.5">
                  <ReceiptText className="size-4 text-primary" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">
                      {t.id} · {t.item}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {formatTanggalSingkat(t.tanggal)} · {formatIDRShort(t.nilai)} · {t.metode}
                    </p>
                  </div>
                  <StatusBadge status={t.status} />
                </div>
              ))}
              <Button asChild size="sm" variant="outline">
                <Link to="/pesanan/daftar">Lihat Pesanan</Link>
              </Button>
            </div>
          ) : (
            <EmptyState
              title="Belum ada pesanan"
              description="Layanan dan pesanan Peserta ini akan tampil di sini."
              icon={ReceiptText}
              action={
                <Button asChild size="sm" variant="outline">
                  <Link to="/pesanan/daftar">Daftar Pesanan</Link>
                </Button>
              }
            />
          )}
        </TabsContent>

        {/* 7. Monitoring & Tindak Lanjut */}
        <TabsContent value="monitoring" className="mt-4 space-y-3">
          {tindakLanjut.length > 0 || tugas.length > 0 ? (
            <div className="space-y-2">
              {tindakLanjut.map((t) => (
                <div key={t.id} className="rounded-lg border border-border/70 px-3 py-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge status={t.kategori} tone="info" />
                    <StatusBadge status={t.prioritas} tone={t.prioritas === "Tinggi" ? "danger" : "warning"} />
                    <span className="text-xs text-muted-foreground">tenggat {t.tenggat}</span>
                  </div>
                  <p className="mt-1.5 text-sm">{t.hal}</p>
                </div>
              ))}
              {tugas.map((t) => (
                <div key={t.id} className="rounded-lg border border-border/70 px-3 py-2.5 text-sm">
                  <p>{t.judul}</p>
                  <p className="text-xs text-muted-foreground">
                    {t.kategori} · tenggat {t.tenggat} · {t.selesai ? "selesai" : "belum selesai"}
                  </p>
                </div>
              ))}
              <Button asChild size="sm" variant="outline">
                <Link to="/monitoring">Monitoring Peserta</Link>
              </Button>
            </div>
          ) : (
            <EmptyState
              title="Tidak ada tindak lanjut terbuka"
              description="Tidak ada tugas atau tindak lanjut yang terkait Peserta ini saat ini."
              icon={CalendarCheck2}
              action={
                <Button asChild size="sm" variant="outline">
                  <Link to="/monitoring">Monitoring Peserta</Link>
                </Button>
              }
            />
          )}
        </TabsContent>

        {/* 8. Riwayat Perubahan */}
        <TabsContent value="riwayat" className="mt-4 space-y-3">
          {riwayat.length > 0 ? (
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-base">
                  <History className="size-4 text-primary" />
                  Riwayat Perubahan
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="relative space-y-3 border-l border-border pl-4">
                  {riwayat.map((r) => (
                    <li key={r.id} className="relative">
                      <span className="absolute -left-[21px] top-1 size-2.5 rounded-full border-2 border-card bg-primary" />
                      <p className="text-sm font-medium leading-snug">{r.aksi}</p>
                      <p className="text-xs text-muted-foreground">
                        {r.waktu} WIB · {r.pengguna} — {r.detail}
                      </p>
                    </li>
                  ))}
                </ol>
                <p className="mt-3 text-xs text-muted-foreground">
                  Setelah verifikasi, setiap perubahan data wajib tercatat di sini (audit log di backend).
                </p>
              </CardContent>
            </Card>
          ) : (
            <EmptyState
              title="Belum ada riwayat"
              description="Perubahan data Peserta ini akan tercatat di sini, termasuk siapa yang mengisi dan kapan."
              icon={History}
            />
          )}
        </TabsContent>
      </Tabs>

      <p className="text-xs text-muted-foreground">
        Data ditampilkan {formatTanggal(new Date())} — seluruh isi halaman adalah data simulasi.
      </p>
    </div>
  );
}

function Baris({ label, nilai, mono }: { label: string; nilai: string; mono?: boolean }) {
  return (
    <div className="flex items-start justify-between gap-2">
      <span className="shrink-0 text-muted-foreground">{label}</span>
      <span className={mono ? "font-mono text-xs" : "text-right text-sm font-medium"}>{nilai}</span>
    </div>
  );
}
