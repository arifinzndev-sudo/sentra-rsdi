import { createFileRoute } from "@tanstack/react-router";

import { PlaceholderPage } from "@/components/placeholder-page";
import { pageHead } from "@/lib/page-meta";

export const Route = createFileRoute("/katalog/program")({
  head: () => pageHead("/katalog/program"),
  component: PlaceholderRoute,
});

function PlaceholderRoute() {
  return <PlaceholderPage pageKey="/katalog/program" />;
}
