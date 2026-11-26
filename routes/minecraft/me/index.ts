import { createFileRoute } from "@tanstack/react-router";
import { requireNativeMinecraft } from "@/middlewares/minecraft";
import { actNativeProfile } from "@/controllers/minecraft";

export const Route = createFileRoute("/minecraft/me/")({
  server: {
    handlers: ({ createHandlers }) =>
      createHandlers({
        GET: { middleware: [requireNativeMinecraft()], handler: actNativeProfile },
        HEAD: {
          middleware: [requireNativeMinecraft()],
          handler: actNativeProfile,
        },
      }),
  },
});
