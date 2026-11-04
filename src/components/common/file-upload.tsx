import { useEffect, useRef, useState } from "react";
import { AlertTriangle, CheckCircle2, FileImage, Replace, Trash2, UploadCloud } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

/** Tipe gambar yang diizinkan untuk unggahan dokumen asesmen. */
export const MIME_GAMBAR_DIIZINKAN = ["image/jpeg", "image/png", "image/webp"];
export const EKSTENSI_GAMBAR_DIIZINKAN = ["jpg", "jpeg", "png", "webp"];
export const UKURAN_MAKS_MB = 10;

/** Metadata unggahan yang akan disimpan bersama dokumen (simulasi). */
export interface MetaUnggahan {
  namaFile: string;
  ukuranKb: number;
  waktuUnggah: string;
  pengunggah: string;
}

interface FileUploadFieldProps {
  label: string;
  hint?: string | undefined;
  required?: boolean | undefined;
  file: File | null;
  meta?: MetaUnggahan | undefined;
  /** Pesan kesalahan dari validasi luar (mis. kelengkapan formulir). */
  error?: string | undefined;
  /** Dipanggil dengan file valid, atau null bila tidak valid/gagal. */
  onChange: (file: File | null, error?: string) => void;
  className?: string | undefined;
}

/**
 * Unggahan gambar satu file untuk formulir asesmen: validasi tipe dan ukuran,
 * pratinjau, status, serta tombol ganti/hapus. Selama backend belum terhubung,
 * berkas hanya disimpan sementara di peramban dan ditandai Data Simulasi.
 */
export function FileUploadField({ label, hint, required, file, meta, error, onChange, className }: FileUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [errorInternal, setErrorInternal] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const pesanError = errorInternal ?? error;

  useEffect(() => {
    if (!file) {
      setPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  function terima(next: File | null) {
    if (!next) {
      setErrorInternal(null);
      onChange(null);
      return;
    }
    const ekstensi = next.name.split(".").pop()?.toLowerCase() ?? "";
    if (!MIME_GAMBAR_DIIZINKAN.includes(next.type) || !EKSTENSI_GAMBAR_DIIZINKAN.includes(ekstensi)) {
      const pesan = "Format tidak didukung. Gunakan JPEG, PNG, atau WebP, lalu coba lagi.";
      setErrorInternal(pesan);
      onChange(null, pesan);
      return;
    }
    if (next.size > UKURAN_MAKS_MB * 1024 * 1024) {
      const pesan = `Ukuran file melebihi ${UKURAN_MAKS_MB} MB. Pilih file yang lebih kecil, lalu coba lagi.`;
      setErrorInternal(pesan);
      onChange(null, pesan);
      return;
    }
    setErrorInternal(null);
    onChange(next);
  }

  return (
    <div className={cn("space-y-1.5", className)}>
      <Label>
        {label}
        {required ? <span className="text-destructive"> *</span> : null}
      </Label>
      {hint ? <p className="text-xs text-muted-foreground">{hint}</p> : null}

      {!file ? (
        <div
          className={cn(
            "flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed px-4 py-5 text-center",
            pesanError ? "border-destructive/60 bg-destructive/5" : "border-border bg-muted/30",
          )}
        >
          <span className="flex size-9 items-center justify-center rounded-full bg-muted">
            <UploadCloud className="size-4 text-muted-foreground" />
          </span>
          <p className="text-xs text-muted-foreground">
            {pesanError ?? `JPEG, PNG, atau WebP · maksimum ${UKURAN_MAKS_MB} MB`}
          </p>
          <Button type="button" variant="outline" size="sm" onClick={() => inputRef.current?.click()}>
            <UploadCloud className="size-4" />
            Pilih File
          </Button>
        </div>
      ) : (
        <div className="flex gap-3 rounded-xl border border-border bg-card p-3">
          <span className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-muted">
            {previewUrl ? (
              <img src={previewUrl} alt={`Pratinjau ${label}`} className="size-full object-cover" />
            ) : (
              <FileImage className="size-6 text-muted-foreground" />
            )}
          </span>
          <div className="min-w-0 flex-1 space-y-1">
            <p className="truncate text-sm font-medium">{file.name}</p>
            <p className="text-xs text-muted-foreground">
              {Math.max(1, Math.round(file.size / 1024))} KB · Tersimpan sementara (Data Simulasi)
            </p>
            {meta ? (
              <p className="text-xs text-muted-foreground">
                Diunggah {meta.waktuUnggah} WIB · {meta.pengunggah} · menunggu verifikasi
              </p>
            ) : null}
            <p className="flex items-center gap-1 text-xs text-success">
              <CheckCircle2 className="size-3.5" />
              File siap dikirim bersama formulir
            </p>
            <div className="flex gap-2 pt-1">
              <Button type="button" variant="outline" size="sm" onClick={() => inputRef.current?.click()}>
                <Replace className="size-4" />
                Ganti
              </Button>
              <Button type="button" variant="outline" size="sm" onClick={() => terima(null)}>
                <Trash2 className="size-4" />
                Hapus
              </Button>
            </div>
          </div>
        </div>
      )}

      {pesanError ? (
        <p className="flex items-start gap-1.5 text-xs text-destructive">
          <AlertTriangle className="mt-0.5 size-3.5 shrink-0" />
          {pesanError}
        </p>
      ) : null}

      <input
        ref={inputRef}
        type="file"
        accept={MIME_GAMBAR_DIIZINKAN.join(",")}
        className="hidden"
        onChange={(e) => {
          terima(e.target.files?.[0] ?? null);
          e.target.value = "";
        }}
      />
    </div>
  );
}
