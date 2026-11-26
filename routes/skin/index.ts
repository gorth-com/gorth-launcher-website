import { createFileRoute } from "@tanstack/react-router";
import { requireAuth } from "@/middlewares/auth";
import { actListSkins, actSaveSkin, actDeleteSkin } from "@/controllers/skin";

export const Route = createFileRoute("/skin/")({
  server: {
    handlers: ({ createHandlers }) =>
      createHandlers({
        GET: { middleware: [requireAuth()], handler: actListSkins },
        HEAD: { middleware: [requireAuth()], handler: actListSkins },
        POST: { middleware: [requireAuth(true)], handler: actSaveSkin },
        DELETE: { middleware: [requireAuth(true)], handler: actDeleteSkin },
      }),
  },
});
