import { createFileRoute } from "@tanstack/react-router";
import Page from "@/pages/account/skin/index";

export const Route = createFileRoute("/account/skin/")({
  component: Page,
  head: () => ({ meta: [{ name: "robots", content: "noindex,nofollow" }] }),
});
