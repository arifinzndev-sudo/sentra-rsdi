import { createFileRoute } from "@tanstack/react-router";

import { PlaceholderPage } from "@/components/placeholder-page";
import { pageHead } from "@/lib/page-meta";

export const Route = createFileRoute("/peserta/asesmen")({
  head: () => pageHead("/peserta/asesmen"),
  component: PlaceholderRoute,
});

function PlaceholderRoute() {
  return <PlaceholderPage pageKey="/peserta/asesmen" />;
}
