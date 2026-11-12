import { createFileRoute } from "@tanstack/react-router";
import { metadata } from "@/controllers/minecraft";

export const Route = createFileRoute("/minecraft/")({
  server: {
    handlers: ({ createHandlers }) =>
      createHandlers({
        GET: metadata,
        HEAD: metadata,
      }),
  },
});
