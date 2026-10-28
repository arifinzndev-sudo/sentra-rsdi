import { ChevronRight, House, HeartPulse } from "lucide-react";
import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { MENU_GROUPS, findMenuItem } from "@/lib/menu";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";

/** Sidebar navigasi admin Sentra RSDI — navy gelap, grup menu dapat dilipat. */
export function AppSidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const initialOpen = (): Record<string, boolean> => {
    const state: Record<string, boolean> = {};
    for (const group of MENU_GROUPS) {
      const isActive = group.items.some((item) => isActivePath(item.path, pathname));
      state[group.title] = isActive || group.title === "Peserta" || group.title === "Program Peserta";
    }
    return state;
  };
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(initialOpen);

  // Pastikan grup yang memuat halaman aktif selalu terbuka saat berpindah halaman.
  useEffect(() => {
    const active = MENU_GROUPS.find((group) => group.items.some((item) => isActivePath(item.path, pathname)));
    if (active) setOpenGroups((prev) => ({ ...prev, [active.title]: true }));
  }, [pathname]);

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      <SidebarHeader className="border-b border-sidebar-border px-3 py-4">
        <Link to="/" className="flex items-center gap-2.5 overflow-hidden rounded-md px-1 py-1 outline-none">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-sidebar-primary text-sidebar-primary-foreground shadow-sm">
            <House className="size-5" strokeWidth={2.4} />
          </span>
          <span className="min-w-0">
            <span className="block truncate font-display text-[15px] font-bold leading-tight text-sidebar-accent-foreground">
              Sentra RSDI
            </span>
            <span className="block truncate text-[10px] leading-tight text-sidebar-foreground/70">
              Rumah Sehat Diabetes Indonesia
            </span>
          </span>
        </Link>
      </SidebarHeader>

      <SidebarContent className="scroll-area-admin">
        {MENU_GROUPS.map((group) => {
          const hasChildren = group.items.length > 1 || group.items[0].path !== "/";
          const activeItem = group.items.find((item) => isActivePath(item.path, pathname));

          return (
            <Collapsible
              key={group.title}
              open={openGroups[group.title]}
              onOpenChange={(open) => setOpenGroups((prev) => ({ ...prev, [group.title]: open }))}
              className="group/collapsible"
            >
              <SidebarGroup>
                <CollapsibleTrigger asChild>
                  <SidebarGroupLabel
                    className={cnActive(activeItem)}
                    title={group.title}
                  >
                    <group.icon className="size-4 shrink-0" />
                    <span className="truncate">{group.title}</span>
                    {hasChildren ? (
                      <ChevronRight className="ml-auto size-3.5 shrink-0 transition-transform group-data-[state=open]/collapsible:rotate-90" />
                    ) : null}
                  </SidebarGroupLabel>
                </CollapsibleTrigger>

                {hasChildren ? (
                  <CollapsibleContent>
                    <SidebarGroupContent>
                      <SidebarMenu>
                        {group.items.map((item) => (
                          <SidebarMenuItem key={item.path}>
                            <SidebarMenuButton asChild isActive={isActivePath(item.path, pathname)} tooltip={item.title}>
                              <Link to={item.path} className="truncate">
                                {item.title}
                              </Link>
                            </SidebarMenuButton>
                          </SidebarMenuItem>
                        ))}
                      </SidebarMenu>
                    </SidebarGroupContent>
                  </CollapsibleContent>
                ) : (
                  <SidebarGroupContent>
                    <SidebarMenu>
                      <SidebarMenuItem>
                        <SidebarMenuButton asChild isActive={pathname === "/"} tooltip={group.title}>
                          <Link to="/" className="truncate">
                            Ringkasan Operasional
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    </SidebarMenu>
                  </SidebarGroupContent>
                )}
              </SidebarGroup>
            </Collapsible>
          );
        })}
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border px-3 py-3">
        <div className="flex items-center gap-2.5 overflow-hidden rounded-lg bg-sidebar-accent px-2.5 py-2">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-sidebar-primary/20 text-xs font-bold text-sidebar-primary">
            AS
          </span>
          <span className="min-w-0">
            <span className="block truncate text-xs font-semibold text-sidebar-accent-foreground">Admin Sistem</span>
            <span className="block truncate text-[10px] text-sidebar-foreground/70">Bandung · Data Demo</span>
          </span>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}

function isActivePath(path: string, pathname: string): boolean {
  if (path === "/") return pathname === "/";
  return pathname === path || pathname.startsWith(`${path}/`);
}

function cnActive(activeItem?: unknown) {
  return activeItem
    ? "text-sidebar-primary-foreground font-semibold data-[slot=sidebar-group-label]:opacity-100"
    : "text-sidebar-foreground/75 hover:text-sidebar-accent-foreground";
}

// Re-export agar komponen SidebarMenuSub tetap tersedia bila dipakai pengembangan lanjutan.
export { SidebarMenuSub, SidebarMenuSubItem, SidebarMenuSubButton, HeartPulse };
