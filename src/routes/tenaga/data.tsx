import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/page-meta";

export const Route = createFileRoute("/tenaga/data")({
  head: () => pageHead("/tenaga/data"),
  component: TenagaIndexRoute,
});

function TenagaIndexRoute() {
  return <div className="mx-auto max-w-6xl space-y-5"><PageHeader title="Advisor & Pendamping" stage={3} description="Daftar Advisor dan Pendamping dikelola terpisah sesuai fungsi dan kewenangannya. Data simulasi." /><div className="flex flex-wrap gap-2"><Button asChild><Link to="/tenaga/advisor">Daftar Advisor</Link></Button><Button asChild variant="outline"><Link to="/tenaga/pendamping">Daftar Pendamping</Link></Button></div></div>;
}