import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { LegalWorkspace } from "../components/legal-workspace";
import type { Workspace } from "../components/legal-copy";
export const Route = createFileRoute("/")({
  validateSearch: z.object({ lang: z.string().optional(), tab: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "AI 勞資與移民法規智能助手 | Trợ lý Pháp lý AI" },
      {
        name: "description",
        content:
          "Bilingual legal assistance demo for labor rights, immigration, contract review and interview practice in Taiwan.",
      },
      { property: "og:title", content: "AI 勞資與移民法規智能助手" },
      {
        property: "og:description",
        content: "Understand your rights in Taiwan in Traditional Chinese and Vietnamese.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});
function Index() {
  const { lang, tab } = Route.useSearch();
  const view: Workspace =
    tab === "scanner" || tab === "review" || tab === "interview" ? tab : "chat";
  return <LegalWorkspace locale={lang === "vi" ? "vi" : "zh"} view={view} />;
}
