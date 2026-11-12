import { createFileRoute } from "@tanstack/react-router";
import Page from "@/pages/account/settings/index";

export const Route = createFileRoute("/account/settings/")({
  component: Page,
  head: () => ({ meta: [{ name: "robots", content: "noindex,nofollow" }] }),
});
