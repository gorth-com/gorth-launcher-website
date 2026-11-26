import { createFileRoute } from "@tanstack/react-router";
import { actRefreshGameSession } from "@/controllers/minecraft";

export const Route = createFileRoute("/minecraft/authserver/refresh/")({
  server: {
    handlers: ({ createHandlers }) =>
      createHandlers({
        POST: actRefreshGameSession,
      }),
  },
});
