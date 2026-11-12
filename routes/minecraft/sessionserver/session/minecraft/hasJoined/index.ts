import { createFileRoute } from "@tanstack/react-router";
import { hasJoinedMinecraft } from "@/controllers/minecraft";

export const Route = createFileRoute(
  "/minecraft/sessionserver/session/minecraft/hasJoined/",
)({
  server: {
    handlers: ({ createHandlers }) =>
      createHandlers({
        GET: hasJoinedMinecraft,
        HEAD: hasJoinedMinecraft,
      }),
  },
});
