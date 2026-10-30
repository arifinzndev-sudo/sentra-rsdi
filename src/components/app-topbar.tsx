import { Bell, ChevronRight, CircleUserRound, Search } from "lucide-react";
import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import { MENU_GROUPS, findMenuItem, type MenuItem } from "@/lib/menu";
import { NOTIFIKASI_DEMO } from "@/data/demo";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

const SEMUA_ITEM: (MenuItem & { grup: string })[] = MENU_GROUPS.flatMap((group) =>
  group.items.map((item) => ({ ...item, grup: group.title })),
);

/** Topbar admin: breadcrumb, pencarian menu, notifikasi, profil, dan penanda Data Simulasi. */
export function AppTopbar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const found = findMenuItem(pathname);
  const [tanggal, setTanggal] = useState<string>("");

  useEffect(() => {
    const perbarui = () =>
      setTanggal(
        new Intl.DateTimeFormat("id-ID", {
          weekday: "short",
          day: "numeric",
          month: "short",
          year: "numeric",
          timeZone: "Asia/Jakarta",
        }).format(new Date()),
      );
    perbarui();
    const timer = setInterval(perbarui, 60_000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-2 border-b border-border bg-background/90 px-3 backdrop-blur md:px-5">
      <SidebarTrigger className="-ml-1 text-muted-foreground hover:text-foreground" />
      <Separator orientation="vertical" className="!h-5" />

      <Breadcrumb className="min-w-0">
        <BreadcrumbList className="min-w-0 flex-nowrap">
          <BreadcrumbItem className="shrink-0">
            <Link to="/" className="text-muted-foreground transition-colors hover:text-foreground">
              Sentra RSDI
            </Link>
          </BreadcrumbItem>
          {found ? (
            <>
              {found.item.path !== "/" ? (
                <>
                  <BreadcrumbSeparator className="shrink-0" />
                  <BreadcrumbItem className="hidden min-w-0 lg:inline-flex">
                    <span className="truncate text-muted-foreground">{found.group.title}</span>
                  </BreadcrumbItem>
                </>
              ) : null}
              <BreadcrumbSeparator className="shrink-0" />
              <BreadcrumbItem className="min-w-0">
                <BreadcrumbPage className="truncate whitespace-nowrap">
                  {found.item.path === "/" ? "Dashboard" : found.item.title}
                </BreadcrumbPage>
              </BreadcrumbItem>
            </>
          ) : null}
        </BreadcrumbList>
      </Breadcrumb>

      <div className="ml-auto flex items-center gap-2">
        <MenuSearch />
        <Badge variant="outline" className="hidden border-dashed border-warning/50 bg-warning/10 text-warning-foreground sm:inline-flex">
          Data Simulasi
        </Badge>
        <span className="hidden items-center gap-1.5 whitespace-nowrap text-xs text-muted-foreground xl:flex">
          {tanggal || "\u00A0"}
        </span>
        <NotifikasiPopover />
        <ProfilMenu />
      </div>
    </header>
  );
}

/** Pencarian menu: menampilkan halaman yang cocok dan membukanya. */
function MenuSearch() {
  const [query, setQuery] = useState("");
  const [fokus, setFokus] = useState(false);
  const bungkusRef = useRef<HTMLDivElement>(null);

  const hasil = query.trim()
    ? SEMUA_ITEM.filter((item) =>
        `${item.grup} ${item.title}`.toLowerCase().includes(query.trim().toLowerCase()),
      ).slice(0, 7)
    : [];

  return (
    <div
      ref={bungkusRef}
      className="relative hidden md:block"
      onFocus={() => setFokus(true)}
      onBlur={(e) => {
        if (!bungkusRef.current?.contains(e.relatedTarget as Node)) setFokus(false);
      }}
    >
      <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => e.key === "Escape" && setFokus(false)}
        placeholder="Cari menu…"
        className="h-9 w-44 pl-8 xl:w-56"
        aria-label="Pencarian menu"
      />
      {fokus && hasil.length > 0 ? (
        <div className="absolute right-0 top-11 z-30 w-72 overflow-hidden rounded-xl border border-border bg-popover p-1.5 shadow-lg">
          {hasil.map((item) => (
            <button
              key={item.path}
              type="button"
              className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm hover:bg-accent"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                setQuery("");
                setFokus(false);
              }}
            >
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">{item.title}</span>
                <span className="block truncate text-xs text-muted-foreground">{item.grup}</span>
              </span>
              <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
              {/* Navigasi memakai overlay Link agar tetap memakai router. */}
              <Link to={item.path} className="absolute inset-0 opacity-0" aria-hidden tabIndex={-1}>
                {item.title}
              </Link>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/** Notifikasi demo; setiap item membuka halaman terkait. */
function NotifikasiPopover() {
  const jumlahBaru = NOTIFIKASI_DEMO.filter((n) => n.baru).length;
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="relative rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          aria-label={`Notifikasi (${jumlahBaru} baru)`}
        >
          <Bell className="size-4.5" />
          {jumlahBaru > 0 ? (
            <span className="absolute right-0.5 top-0.5 flex size-4 items-center justify-center rounded-full bg-destructive text-[9px] font-bold text-destructive-foreground">
              {jumlahBaru}
            </span>
          ) : null}
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 p-0">
        <p className="border-b border-border px-4 py-2.5 text-sm font-semibold">Notifikasi</p>
        <div className="divide-y divide-border/70">
          {NOTIFIKASI_DEMO.map((notif) => (
            <Link
              key={notif.id}
              to={notif.path}
              className="block px-4 py-2.5 transition-colors hover:bg-accent"
            >
              <p className="flex items-center gap-2 text-sm font-medium">
                {notif.baru ? <span className="size-1.5 shrink-0 rounded-full bg-destructive" /> : null}
                {notif.judul}
              </p>
              <p className="pl-3.5 text-xs text-muted-foreground">{notif.detail}</p>
            </Link>
          ))}
        </div>
        <p className="border-t border-border px-4 py-2 text-center text-[10px] text-muted-foreground">
          Notifikasi simulasi — akan terhubung saat backend aktif
        </p>
      </PopoverContent>
    </Popover>
  );
}

/** Menu profil pengguna; aksi mengarah ke halaman pengaturan terkait. */
function ProfilMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="flex size-8.5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground outline-none ring-offset-background transition-colors focus-visible:ring-2 focus-visible:ring-ring"
          aria-label="Menu profil pengguna"
        >
          AS
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel>
          <span className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary">
              <CircleUserRound className="size-5" />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold text-foreground">Admin Sistem</span>
              <span className="block truncate text-xs font-normal text-muted-foreground">
                Admin Sistem SENTRA · Bandung
              </span>
            </span>
          </span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link to="/pengaturan/pengguna">Pengguna & Hak Akses</Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link to="/pengaturan/audit">Audit Log</Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <p className="px-2 py-1.5 text-[10px] text-muted-foreground">
          Sesi simulasi — autentikasi dihubungkan pada tahap keamanan
        </p>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
