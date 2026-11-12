import { createFileRoute } from "@tanstack/react-router";
import { lookupMinecraftProfiles } from "@/controllers/minecraft";

export const Route = createFileRoute("/minecraft/api/profiles/minecraft/")({
  server: {
    handlers: ({ createHandlers }) =>
      createHandlers({
        POST: lookupMinecraftProfiles,
      }),
  },
});
