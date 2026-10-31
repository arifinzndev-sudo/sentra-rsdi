import { ChevronLeft, ChevronRight, Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";

import { EmptyState } from "@/components/common/empty-state";
import { TableSkeleton } from "@/components/common/loading";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface DataTableColumn<T> {
  key: string;
  header: string;
  className?: string;
  render: (row: T) => React.ReactNode;
}

export interface DataTableFilter<T> {
  key: string;
  label: string;
  options: string[];
  /** Nilai kolom baris yang dibandingkan dengan pilihan filter. */
  accessor: (row: T) => string;
  value: string;
  onChange: (value: string) => void;
}

interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  /** Teks baris yang dicari saat pengguna mengetik. */
  searchText?: ((row: T) => string) | undefined;
  searchPlaceholder?: string | undefined;
  filters?: DataTableFilter<T>[] | undefined;
  pageSize?: number | undefined;
  isLoading?: boolean | undefined;
  emptyTitle?: string | undefined;
  emptyDescription?: string | undefined;
  emptyAction?: React.ReactNode;
  className?: string | undefined;
}

/**
 * Tabel reusable admin: pencarian, filter, paginasi, keadaan memuat,
 * kosong, dan kesalahan dipisah lewat prop `isLoading`/`emptyTitle`.
 */
export function DataTable<T>({
  columns,
  rows,
  rowKey,
  searchText,
  searchPlaceholder = "Cari…",
  filters,
  pageSize = 5,
  isLoading = false,
  emptyTitle = "Belum ada data",
  emptyDescription,
  emptyAction,
  className,
}: DataTableProps<T>) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);

  const filtered = useMemo(() => {
    let result = rows;
    if (search.trim() && searchText) {
      const q = search.trim().toLowerCase();
      result = result.filter((row) => searchText(row).toLowerCase().includes(q));
    }
    if (filters) {
      for (const filter of filters) {
        if (filter.value && filter.value !== "semua") {
          result = result.filter((row) => filter.accessor(row) === filter.value);
        }
      }
    }
    return result;
  }, [rows, search, searchText, filters]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, pageCount - 1);
  const visible = filtered.slice(safePage * pageSize, safePage * pageSize + pageSize);

  return (
    <div className={cn("space-y-3", className)}>
      {searchText || (filters && filters.length > 0) ? (
        <div className="flex flex-wrap items-center gap-2">
          {searchText ? (
            <div className="relative min-w-52 flex-1 max-w-xs">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(0);
                }}
                placeholder={searchPlaceholder}
                className="h-9 pl-8"
                aria-label={searchPlaceholder}
              />
            </div>
          ) : null}
          {filters?.map((filter) => (
            <Select
              key={filter.key}
              value={filter.value}
              onValueChange={(v) => {
                filter.onChange(v);
                setPage(0);
              }}
            >
              <SelectTrigger className="h-9 w-44" aria-label={filter.label}>
                <SlidersHorizontal className="size-3.5 text-muted-foreground" />
                <SelectValue placeholder={filter.label} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="semua">{`${filter.label}: Semua`}</SelectItem>
                {filter.options.map((opt) => (
                  <SelectItem key={opt} value={opt}>
                    {opt}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          ))}
        </div>
      ) : null}

      {isLoading ? (
        <TableSkeleton columns={Math.min(columns.length, 5)} />
      ) : visible.length === 0 ? (
        <EmptyState title={emptyTitle} description={emptyDescription} action={emptyAction} />
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border bg-card">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/60">
                {columns.map((col) => (
                  <th
                    key={col.key}
                    className={cn(
                      "whitespace-nowrap px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground",
                      col.className,
                    )}
                  >
                    {col.header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visible.map((row) => (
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
      )}

      {!isLoading && filtered.length > pageSize ? (
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>
            Menampilkan {safePage * pageSize + 1}–{Math.min((safePage + 1) * pageSize, filtered.length)} dari {filtered.length}
          </span>
          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="icon"
              className="size-7"
              disabled={safePage === 0}
              onClick={() => setPage(safePage - 1)}
              aria-label="Halaman sebelumnya"
            >
              <ChevronLeft className="size-4" />
            </Button>
            <span className="px-1">
              Halaman {safePage + 1} dari {pageCount}
            </span>
            <Button
              variant="outline"
              size="icon"
              className="size-7"
              disabled={safePage >= pageCount - 1}
              onClick={() => setPage(safePage + 1)}
              aria-label="Halaman berikutnya"
            >
              <ChevronRight className="size-4" />
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
