import { createFileRoute } from "@tanstack/react-router";

import { PlaceholderPage } from "@/components/placeholder-page";
import { pageHead } from "@/lib/page-meta";

export const Route = createFileRoute("/tenaga/penugasan")({
  head: () => pageHead("/tenaga/penugasan"),
  component: PlaceholderRoute,
});

function PlaceholderRoute() {
  return <PlaceholderPage pageKey="/tenaga/penugasan" />;
}
