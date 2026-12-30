import { createFileRoute } from "@tanstack/react-router";
import { TemplateProgramPage } from "@/components/template-program-page";
import { pageHead } from "@/lib/page-meta";

export const Route = createFileRoute("/program/template")({
  head: () => pageHead("/program/template"),
  component: TemplateProgramPage,
});