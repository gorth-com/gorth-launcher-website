import { createFileRoute } from "@tanstack/react-router";
import { actLookupMinecraftProfiles } from "@/controllers/minecraft";

export const Route = createFileRoute("/minecraft/api/profiles/minecraft/")({
  server: {
    handlers: ({ createHandlers }) =>
      createHandlers({
        POST: actLookupMinecraftProfiles,
      }),
  },
});
