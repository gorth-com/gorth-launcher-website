import { createFileRoute } from "@tanstack/react-router";
import { actMetadata } from "@/controllers/minecraft";

export const Route = createFileRoute("/minecraft/")({
  server: {
    handlers: ({ createHandlers }) =>
      createHandlers({
        GET: actMetadata,
        HEAD: actMetadata,
      }),
  },
});
