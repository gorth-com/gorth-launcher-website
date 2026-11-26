import { createFileRoute } from "@tanstack/react-router";
import { actGetMinecraftProfile } from "@/controllers/minecraft";

export const Route = createFileRoute(
  "/minecraft/sessionserver/session/minecraft/profile/$id/",
)({
  server: {
    handlers: ({ createHandlers }) =>
      createHandlers({
        GET: actGetMinecraftProfile,
        HEAD: actGetMinecraftProfile,
      }),
  },
});
