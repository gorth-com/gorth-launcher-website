import { createFileRoute } from "@tanstack/react-router";
import { actValidateGameSession } from "@/controllers/minecraft";

export const Route = createFileRoute("/minecraft/authserver/validate/")({
  server: {
    handlers: ({ createHandlers }) =>
      createHandlers({
        POST: actValidateGameSession,
      }),
  },
});
