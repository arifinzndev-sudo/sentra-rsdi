import { createFileRoute } from "@tanstack/react-router";

import { TenagaDetailPage } from "@/components/tenaga-page";
import { pageHead } from "@/lib/page-meta";

export const Route = createFileRoute("/tenaga/advisor/$id")({
  head: () => pageHead("/tenaga/advisor/$id"),
  component: AdvisorDetailRoute,
});

function AdvisorDetailRoute() {
  const { id } = Route.useParams();
  return <TenagaDetailPage jenis="Advisor" id={id} />;
}