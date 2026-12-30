import { createFileRoute } from "@tanstack/react-router";
import { ProgramMasterPage } from "@/components/program-master-page";
import { pageHead } from "@/lib/page-meta";

export const Route = createFileRoute("/katalog/program")({
  head: () => pageHead("/katalog/program"),
  component: ProgramMasterPage,
});