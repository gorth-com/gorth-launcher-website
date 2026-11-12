import { createFileRoute } from "@tanstack/react-router";
import { refreshGameSession } from "@/controllers/minecraft";

export const Route = createFileRoute("/minecraft/authserver/refresh/")({
  server: {
    handlers: ({ createHandlers }) =>
      createHandlers({
        POST: refreshGameSession,
      }),
  },
});
