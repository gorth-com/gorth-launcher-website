import "@tanstack/react-start/server-only";
import type { MiddlewareHandler } from "hono";
import { rawGetNativeMinecraftIdentity } from "@/services/minecraft-native";
import type { Binding } from "@/utils/interface";

export function requireNativeMinecraft(): MiddlewareHandler<Binding> {
  return async (context, next) => {
    const { user, nativeSession } = await rawGetNativeMinecraftIdentity(context.req.raw);
    context.set("user", user);
    context.set("minecraftNativeSessionId", nativeSession.id);
    await next();
  };
}
