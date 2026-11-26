import { createFileRoute } from "@tanstack/react-router";
import { requireAuth } from "@/middlewares/auth";
import { actGetSkin } from "@/controllers/skin";

export const Route = createFileRoute("/skin/file/")({
  server: {
    handlers: ({ createHandlers }) =>
      createHandlers({
        GET: { middleware: [requireAuth()], handler: actGetSkin },
        HEAD: { middleware: [requireAuth()], handler: actGetSkin },
      }),
  },
});
