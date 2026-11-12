import { createFileRoute } from "@tanstack/react-router";
import Page from "@/pages/account/download/index";

export const Route = createFileRoute("/account/download/")({
  component: Page,
  head: () => ({ meta: [{ name: "robots", content: "noindex,nofollow" }] }),
});
