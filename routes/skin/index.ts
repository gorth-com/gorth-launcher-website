import { createFileRoute } from "@tanstack/react-router";
import { requireAuth } from "@/middlewares/auth";
import { listSkins, saveSkin, deleteSkin } from "@/controllers/skin";

export const Route = createFileRoute("/skin/")({
  server: {
    handlers: ({ createHandlers }) =>
      createHandlers({
        GET: { middleware: [requireAuth()], handler: listSkins },
        HEAD: { middleware: [requireAuth()], handler: listSkins },
        POST: { middleware: [requireAuth(true)], handler: saveSkin },
        DELETE: { middleware: [requireAuth(true)], handler: deleteSkin },
      }),
  },
});
