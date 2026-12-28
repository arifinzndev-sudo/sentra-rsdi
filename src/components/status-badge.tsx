import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export type ToneStatus = "success" | "warning" | "info" | "danger" | "neutral" | "muted";

const TONE_CLASS: Record<ToneStatus, string> = {
  success: "bg-success text-success-foreground border-success/25",
  warning: "bg-warning text-warning-foreground border-warning/25",
  info: "bg-info text-info-foreground border-info/25",
  danger: "bg-destructive text-destructive-foreground border-destructive/25",
  neutral: "bg-secondary text-secondary-foreground border-transparent",
  muted: "bg-muted text-muted-foreground border-transparent",
};

const STATUS_TONE: Record<string, ToneStatus> = {
  // Peserta
  Aktif: "success",
  Asesmen: "info",
  Menunggu: "warning",
  Selesai: "muted",
  // Pembayaran
  Lunas: "success",
  "Belum Lunas": "warning",
  Cicilan: "info",
  "Menunggu Verifikasi": "neutral",
  "Menunggu Persetujuan": "warning",
  "Menunggu Konfirmasi": "warning",
  "Tidak Aktif": "muted",
  Nonaktif: "muted",
  // Sesi & konfirmasi
  Terjadwal: "info",
  Berlangsung: "success",
  Terlaksana: "muted",
  "Dijadwalkan Ulang": "warning",
  Dibatalkan: "danger",
  "Sedang Sesi": "info",
  Tersedia: "success",
  "Konfirmasi Peserta": "warning",
  "Konfirmasi Tenaga": "warning",
  // Program
  Berjalan: "success",
  "Menunggu Mulai": "muted",
  Ditangguhkan: "warning",
  Rancangan: "muted",
  Disetujui: "success",
  "Belum Dimulai": "muted",
  "Tidak Hadir": "danger",
  "Perlu Konfirmasi": "warning",
  // Tarif
  Usulan: "warning",
  "Perlu Keputusan": "neutral",
  "Perlu konfirmasi": "warning",
  "Operasional (perlu konfirmasi)": "success",
  Cuti: "muted",
  // Asesmen & dokumen (Tahap 2)
  Draft: "muted",
  "Perlu Dilengkapi": "warning",
  Terverifikasi: "success",
  "Belum Mulai": "muted",
  "Perlu Tinjauan": "warning",
  Ditolak: "danger",
};

export function StatusBadge({
  status,
  className,
  tone,
}: {
  status: string;
  className?: string;
  tone?: ToneStatus;
}) {
  const resolved = tone ?? STATUS_TONE[status] ?? "neutral";
  return (
    <Badge variant="outline" className={cn("font-medium", TONE_CLASS[resolved], className)}>
      {status}
    </Badge>
  );
}

export function StageBadge({ stage, className }: { stage: number; className?: string }) {
  return (
    <Badge
      variant="outline"
      className={cn("border-dashed border-info/40 bg-info/10 text-info font-medium", className)}
    >
      Tahap {stage}
    </Badge>
  );
}
