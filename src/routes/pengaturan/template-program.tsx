import { createFileRoute } from "@tanstack/react-router";
import { TemplateProgramPage } from "@/components/template-program-page";
import { pageHead } from "@/lib/page-meta";

export const Route = createFileRoute("/pengaturan/template-program")({
  head: () => pageHead("/pengaturan/template-program"),
  component: TemplateProgramPage,
});