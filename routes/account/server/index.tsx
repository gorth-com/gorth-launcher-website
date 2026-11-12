import { createFileRoute } from "@tanstack/react-router";
import Page from "@/pages/account/server/index";

export const Route = createFileRoute("/account/server/")({
  component: Page,
  head: () => ({ meta: [{ name: "robots", content: "noindex,nofollow" }] }),
});
