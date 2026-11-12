import { createFileRoute } from "@tanstack/react-router";
import { getMinecraftTexture } from "@/controllers/minecraft";

export const Route = createFileRoute("/minecraft/texture/$checksum/")({
  server: {
    handlers: ({ createHandlers }) =>
      createHandlers({
        GET: getMinecraftTexture,
        HEAD: getMinecraftTexture,
      }),
  },
});
