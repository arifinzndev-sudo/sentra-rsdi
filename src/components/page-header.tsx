import { cn } from "@/lib/utils";
import { StageBadge } from "@/components/status-badge";

interface PageHeaderProps {
  title: string;
  description?: string | undefined;
  /** Nomor tahap modul; bila diisi menampilkan badge tahap. */
  stage?: number | undefined;
  actions?: React.ReactNode;
  className?: string | undefined;
}

export function PageHeader({ title, description, stage, actions, className }: PageHeaderProps) {
  return (
    <div className={cn("flex flex-col gap-3 md:flex-row md:items-start md:justify-between", className)}>
      <div className="max-w-2xl">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="font-display text-2xl font-bold tracking-tight text-foreground">{title}</h1>
          {stage ? <StageBadge stage={stage} /> : null}
        </div>
        {description ? <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{description}</p> : null}
      </div>
      {actions ? <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div> : null}
    </div>
  );
}
