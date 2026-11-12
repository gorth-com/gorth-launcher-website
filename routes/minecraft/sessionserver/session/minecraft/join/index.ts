import { createFileRoute } from "@tanstack/react-router";
import { joinMinecraft } from "@/controllers/minecraft";

export const Route = createFileRoute(
  "/minecraft/sessionserver/session/minecraft/join/",
)({
  server: {
    handlers: ({ createHandlers }) =>
      createHandlers({
        POST: joinMinecraft,
      }),
  },
});
