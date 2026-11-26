import { createFileRoute } from "@tanstack/react-router";
import { requireAuth } from "@/middlewares/auth";
import { actGetProfile, actUpdateProfile } from "@/controllers/profile";

export const Route = createFileRoute("/profile/")({
  server: {
    handlers: ({ createHandlers }) =>
      createHandlers({
        GET: { middleware: [requireAuth()], handler: actGetProfile },
        HEAD: { middleware: [requireAuth()], handler: actGetProfile },
        PATCH: { middleware: [requireAuth(true)], handler: actUpdateProfile },
      }),
  },
});
