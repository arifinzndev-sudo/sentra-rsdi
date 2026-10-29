import { createFileRoute } from "@tanstack/react-router";

import { PlaceholderPage } from "@/components/placeholder-page";
import { pageHead } from "@/lib/page-meta";

export const Route = createFileRoute("/pengaturan/konfigurasi-jadwal")({
  head: () => pageHead("/pengaturan/konfigurasi-jadwal"),
  component: PlaceholderRoute,
});

function PlaceholderRoute() {
  return <PlaceholderPage pageKey="/pengaturan/konfigurasi-jadwal" />;
}
