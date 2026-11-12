import { createFileRoute } from "@tanstack/react-router";
import { getMinecraftProfile } from "@/controllers/minecraft";

export const Route = createFileRoute(
  "/minecraft/sessionserver/session/minecraft/profile/$id/",
)({
  server: {
    handlers: ({ createHandlers }) =>
      createHandlers({
        GET: getMinecraftProfile,
        HEAD: getMinecraftProfile,
      }),
  },
});
