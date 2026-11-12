import { createFileRoute } from "@tanstack/react-router";
import { invalidateGameSession } from "@/controllers/minecraft";

export const Route = createFileRoute("/minecraft/authserver/invalidate/")({
  server: {
    handlers: ({ createHandlers }) =>
      createHandlers({
        POST: invalidateGameSession,
      }),
  },
});
