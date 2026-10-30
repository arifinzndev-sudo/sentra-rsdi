import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

/** Baris kerangka memuat untuk tabel. */
export function TableSkeleton({ rows = 4, columns = 4, className }: { rows?: number; columns?: number; className?: string }) {
  return (
    <div className={cn("space-y-2", className)} aria-busy="true" aria-label="Memuat data">
      {Array.from({ length: rows }).map((_, r) => (
        <div key={r} className="flex items-center gap-3 rounded-lg border border-border/60 px-4 py-3">
          {Array.from({ length: columns }).map((__, c) => (
            <Skeleton key={c} className={cn("h-4", c === 0 ? "w-20" : "flex-1")} />
          ))}
        </div>
      ))}
    </div>
  );
}

/** Keadaan memuat standar untuk kartu/bagian dashboard. */
export function LoadingState({ label = "Memuat data…", className }: { label?: string; className?: string }) {
  return (
    <div className={cn("flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-muted/30 px-6 py-10", className)}>
      <span className="size-5 animate-spin rounded-full border-2 border-primary border-t-transparent" aria-hidden />
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  );
}
