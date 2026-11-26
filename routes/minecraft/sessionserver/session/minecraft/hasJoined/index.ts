import { createFileRoute } from "@tanstack/react-router";
import { actHasJoinedMinecraft } from "@/controllers/minecraft";

export const Route = createFileRoute(
  "/minecraft/sessionserver/session/minecraft/hasJoined/",
)({
  server: {
    handlers: ({ createHandlers }) =>
      createHandlers({
        GET: actHasJoinedMinecraft,
        HEAD: actHasJoinedMinecraft,
      }),
  },
});
