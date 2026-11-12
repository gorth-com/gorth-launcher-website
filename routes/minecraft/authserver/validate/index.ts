import { createFileRoute } from "@tanstack/react-router";
import { validateGameSession } from "@/controllers/minecraft";

export const Route = createFileRoute("/minecraft/authserver/validate/")({
  server: {
    handlers: ({ createHandlers }) =>
      createHandlers({
        POST: validateGameSession,
      }),
  },
});
