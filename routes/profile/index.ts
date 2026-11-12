import { createFileRoute } from "@tanstack/react-router";
import { requireAuth } from "@/middlewares/auth";
import { getProfile, updateProfile } from "@/controllers/profile";

export const Route = createFileRoute("/profile/")({
  server: {
    handlers: ({ createHandlers }) =>
      createHandlers({
        GET: { middleware: [requireAuth()], handler: getProfile },
        HEAD: { middleware: [requireAuth()], handler: getProfile },
        PATCH: { middleware: [requireAuth(true)], handler: updateProfile },
      }),
  },
});
