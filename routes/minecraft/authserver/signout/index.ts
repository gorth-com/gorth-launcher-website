import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/minecraft/authserver/signout/")({
  server: {
    handlers: ({ createHandlers }) =>
      createHandlers({
        POST: () =>
          Response.json(
            {
              error: "ForbiddenOperationException",
              errorMessage: "Use native Gorth sign out.",
            },
            { status: 403 },
          ),
      }),
  },
});
