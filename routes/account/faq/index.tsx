import { createFileRoute } from "@tanstack/react-router";
import Page from "@/pages/account/faq/index";

export const Route = createFileRoute("/account/faq/")({
  component: Page,
  head: () => ({ meta: [{ name: "robots", content: "noindex,nofollow" }] }),
});
