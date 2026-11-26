import { createFileRoute } from "@tanstack/react-router";
import { actGetMinecraftTexture } from "@/controllers/minecraft";

export const Route = createFileRoute("/minecraft/texture/$checksum/")({
  server: {
    handlers: ({ createHandlers }) =>
      createHandlers({
        GET: actGetMinecraftTexture,
        HEAD: actGetMinecraftTexture,
      }),
  },
});
