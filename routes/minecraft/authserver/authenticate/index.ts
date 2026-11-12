import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/minecraft/authserver/authenticate/")({
  server: {
    handlers: ({ createHandlers }) =>
      createHandlers({
        POST: () =>
          Response.json(
            {
              error: "ForbiddenOperationException",
              errorMessage: "Use Gorth SSO through the native Gorth Launcher.",
            },
            { status: 403 },
          ),
      }),
  },
});
