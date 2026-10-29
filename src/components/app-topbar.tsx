import { Bell, CalendarClock, Search } from "lucide-react";
import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { findMenuItem } from "@/lib/menu";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

/** Topbar admin: pemicu sidebar, breadcrumb, penanda data demo, tanggal, dan notifikasi. */
export function AppTopbar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const found = findMenuItem(pathname);
  const [tanggal, setTanggal] = useState<string>("");

  useEffect(() => {
    const perbarui = () =>
      setTanggal(
        new Intl.DateTimeFormat("id-ID", {
          weekday: "long",
          day: "numeric",
          month: "long",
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

      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <Link to="/" className="text-muted-foreground transition-colors hover:text-foreground">
              Sentra RSDI
            </Link>
          </BreadcrumbItem>
          {found ? (
            <>
              {found.item.path !== "/" ? (
                <>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <span className="text-muted-foreground">{found.group.title}</span>
                  </BreadcrumbItem>
                </>
              ) : null}
              {found.group.items.length > 1 ? (
                <>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>{found.item.title}</BreadcrumbPage>
                  </BreadcrumbItem>
                </>
              ) : found.item.path === "/" ? (
                <BreadcrumbItem>
                  <BreadcrumbPage>Dashboard</BreadcrumbPage>
                </BreadcrumbItem>
              ) : null}
            </>
          ) : null}
        </BreadcrumbList>
      </Breadcrumb>

      <div className="ml-auto flex items-center gap-2">
        <div className="relative hidden md:block">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Cari peserta, jadwal, tagihan…"
            className="h-9 w-56 pl-8 lg:w-72"
            aria-label="Pencarian global"
          />
        </div>
        <Badge variant="outline" className="hidden border-dashed border-warning/50 bg-warning/10 text-warning-foreground sm:inline-flex">
          Data Demo Sintetis
        </Badge>
        <span className="hidden items-center gap-1.5 text-xs text-muted-foreground lg:flex">
          <CalendarClock className="size-3.5" />
          {tanggal || "\u00A0"}
        </span>
        <Button variant="ghost" size="icon" className="relative text-muted-foreground" aria-label="Notifikasi">
          <Bell className="size-4.5" />
          <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-destructive" />
        </Button>
        <span
          className="flex size-8.5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground"
          title="Admin Sistem"
        >
          AS
        </span>
      </div>
    </header>
  );
}
