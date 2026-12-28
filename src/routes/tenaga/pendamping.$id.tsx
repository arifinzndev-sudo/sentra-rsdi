import { createFileRoute } from "@tanstack/react-router";

import { TenagaDetailPage } from "@/components/tenaga-page";
import { pageHead } from "@/lib/page-meta";

export const Route = createFileRoute("/tenaga/pendamping/$id")({
  head: () => pageHead("/tenaga/pendamping/$id"),
  component: PendampingDetailRoute,
});

function PendampingDetailRoute() {
  const { id } = Route.useParams();
  return <TenagaDetailPage jenis="Pendamping" id={id} />;
}