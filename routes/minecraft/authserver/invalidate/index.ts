import { createFileRoute } from "@tanstack/react-router";
import { actInvalidateGameSession } from "@/controllers/minecraft";

export const Route = createFileRoute("/minecraft/authserver/invalidate/")({
  server: {
    handlers: ({ createHandlers }) =>
      createHandlers({
        POST: actInvalidateGameSession,
      }),
  },
});
