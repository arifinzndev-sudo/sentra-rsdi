import { createFileRoute } from "@tanstack/react-router";
import { ProgramDetailPage } from "@/components/program-master-page";
import { pageHead } from "@/lib/page-meta";

export const Route = createFileRoute("/katalog/program/$kode")({
  head: () => pageHead("/katalog/program/$kode"),
  component: ProgramDetailRoute,
});

function ProgramDetailRoute() {
  const { kode } = Route.useParams();
  return <ProgramDetailPage kode={kode} />;
}