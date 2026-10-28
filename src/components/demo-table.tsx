import { cn } from "@/lib/utils";

export interface DemoColumn<T> {
  key: string;
  header: string;
  className?: string;
  render: (row: T) => React.ReactNode;
}

interface DemoTableProps<T> {
  columns: DemoColumn<T>[];
  rows: T[];
  caption?: string;
  rowKey: (row: T) => string;
  className?: string;
}

/** Tabel baca-saja untuk data demo sintetis. */
export function DemoTable<T>({ columns, rows, caption, rowKey, className }: DemoTableProps<T>) {
  return (
    <div className={cn("overflow-x-auto rounded-xl border border-border bg-card", className)}>
      <table className="w-full min-w-[640px] text-sm">
        {caption ? (
          <caption className="px-4 py-3 text-left text-xs text-muted-foreground">{caption}</caption>
        ) : null}
        <thead>
          <tr className="border-b border-border bg-muted/60">
            {columns.map((col) => (
              <th
                key={col.key}
                className={cn(
                  "px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground",
                  col.className,
                )}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={rowKey(row)} className="border-b border-border/60 last:border-0 hover:bg-muted/40">
              {columns.map((col) => (
                <td key={col.key} className={cn("px-4 py-2.5 align-middle", col.className)}>
                  {col.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
