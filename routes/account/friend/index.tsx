import { createFileRoute } from "@tanstack/react-router";
import Page from "@/pages/account/friend/index";

export const Route = createFileRoute("/account/friend/")({
  component: Page,
  head: () => ({ meta: [{ name: "robots", content: "noindex,nofollow" }] }),
});
