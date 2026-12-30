import { createFileRoute } from "@tanstack/react-router";

import { AvailabilityPage } from "@/components/availability-page";
import { pageHead } from "@/lib/page-meta";

export const Route = createFileRoute("/tenaga/ketersediaan")({
  head: () => pageHead("/tenaga/ketersediaan"),
  component: AvailabilityPage,
});
