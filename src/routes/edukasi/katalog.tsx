import { createFileRoute } from "@tanstack/react-router";

import { PlaceholderPage } from "@/components/placeholder-page";
import { pageHead } from "@/lib/page-meta";

export const Route = createFileRoute("/edukasi/katalog")({
  head: () => pageHead("/edukasi/katalog"),
  component: PlaceholderRoute,
});

function PlaceholderRoute() {
  return <PlaceholderPage pageKey="/edukasi/katalog" />;
}
