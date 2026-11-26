import { createFileRoute } from "@tanstack/react-router";
import { requireNativeMinecraft } from "@/middlewares/minecraft";
import { actIssueGameSession } from "@/controllers/minecraft";

export const Route = createFileRoute("/minecraft/session/")({
  server: {
    handlers: ({ createHandlers }) =>
      createHandlers({
        POST: {
          middleware: [requireNativeMinecraft()],
          handler: actIssueGameSession,
        },
      }),
  },
});
