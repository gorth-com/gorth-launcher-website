import { createFileRoute } from "@tanstack/react-router";
import { requireAuth } from "@/middlewares/auth";
import { getActiveSkin, activateSkin } from "@/controllers/skin";

export const Route = createFileRoute("/skin/active/")({
  server: {
    handlers: ({ createHandlers }) =>
      createHandlers({
        GET: { middleware: [requireAuth()], handler: getActiveSkin },
        HEAD: { middleware: [requireAuth()], handler: getActiveSkin },
        POST: { middleware: [requireAuth(true)], handler: activateSkin },
      }),
  },
});
