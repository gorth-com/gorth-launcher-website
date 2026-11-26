import { createFileRoute } from "@tanstack/react-router";
import { requireAuth } from "@/middlewares/auth";
import { actGetActiveSkin, actActivateSkin } from "@/controllers/skin";

export const Route = createFileRoute("/skin/active/")({
  server: {
    handlers: ({ createHandlers }) =>
      createHandlers({
        GET: { middleware: [requireAuth()], handler: actGetActiveSkin },
        HEAD: { middleware: [requireAuth()], handler: actGetActiveSkin },
        POST: { middleware: [requireAuth(true)], handler: actActivateSkin },
      }),
  },
});
