import { createFileRoute } from "@tanstack/react-router";
import { requireAuth } from "@/middlewares/auth";
import { getSkin } from "@/controllers/skin";

export const Route = createFileRoute("/skin/file/")({
  server: {
    handlers: ({ createHandlers }) =>
      createHandlers({
        GET: { middleware: [requireAuth()], handler: getSkin },
        HEAD: { middleware: [requireAuth()], handler: getSkin },
      }),
  },
});
