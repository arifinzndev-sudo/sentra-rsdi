import { getPageConfig } from "@/data/pages";

/** Metadata head untuk halaman admin; dipanggil dari head() setiap rute. */
export function pageHead(path: string) {
  const config = getPageConfig(path);
  const title = `${config.title} · Sentra RSDI`;
  return {
    meta: [
      { title },
      { name: "description", content: config.description },
      { property: "og:title", content: title },
      { property: "og:description", content: config.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  };
}
