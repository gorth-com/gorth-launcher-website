import "@tanstack/react-start/server-only";
import { createMiddleware } from "@tanstack/react-start";
import { getNativeMinecraftIdentity } from "@/services/minecraft-native";

export function requireNativeMinecraft() {
  return createMiddleware({ type: "request" }).server(
    async ({ request, next }) => {
      const identity = await getNativeMinecraftIdentity(request);
      return next({
        context: {
          user: identity.user,
          minecraftNativeSessionId: identity.nativeSession.id,
        },
      });
    },
  );
}
