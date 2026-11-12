import { createFileRoute } from "@tanstack/react-router";
import { requireNativeMinecraft } from "@/middlewares/minecraft";
import { nativeProfile } from "@/controllers/minecraft";

export const Route = createFileRoute("/minecraft/me/")({
  server: {
    handlers: ({ createHandlers }) =>
      createHandlers({
        GET: { middleware: [requireNativeMinecraft()], handler: nativeProfile },
        HEAD: {
          middleware: [requireNativeMinecraft()],
          handler: nativeProfile,
        },
      }),
  },
});
