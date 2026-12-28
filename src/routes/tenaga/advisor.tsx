import { createFileRoute } from "@tanstack/react-router";

import { TenagaPage } from "@/components/tenaga-page";
import { pageHead } from "@/lib/page-meta";

export const Route = createFileRoute("/tenaga/advisor")({
  head: () => pageHead("/tenaga/advisor"),
  component: () => <TenagaPage jenis="Advisor" />,
});