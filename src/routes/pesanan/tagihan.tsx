import { createFileRoute } from "@tanstack/react-router";

import { PlaceholderPage } from "@/components/placeholder-page";
import { pageHead } from "@/lib/page-meta";

export const Route = createFileRoute("/pesanan/tagihan")({
  head: () => pageHead("/pesanan/tagihan"),
  component: PlaceholderRoute,
});

function PlaceholderRoute() {
  return <PlaceholderPage pageKey="/pesanan/tagihan" />;
}
