import "@tanstack/react-start/server-only";
import type { Event } from "@/modules/utils/interface";
import { readJson, RequestError } from "@gorth-com/principle/modules/http/hono";
import { getAuthConfig } from "@/lib/auth/config";
import { minecraftPublicKey } from "@/lib/minecraft/keys";
import {
  issueGameSessionSchema,
  gameTokenInputSchema,
  gameJoinSchema,
  gameHasJoinedSchema,
  gameUuidSchema,
  gameNamesSchema,
} from "@/schemas/minecraft";
import {
  rawGetMinecraftProfile as getMinecraftProfileServices,
  rawIssueGameSession as issueGameSessionServices,
  rawGetValidGameSession as getValidGameSessionServices,
  rawRefreshGameSession as refreshGameSessionServices,
  rawInvalidateGameSession as invalidateGameSessionServices,
  rawJoinMinecraft as joinMinecraftServices,
  rawGetSignedMinecraftProfile as getSignedMinecraftProfileServices,
  rawHasJoinedMinecraft as hasJoinedMinecraftServices,
  rawGetMinecraftTexture as getMinecraftTextureServices,
  rawLookupMinecraftProfiles as lookupMinecraftProfilesServices,
} from "@/models/minecraft-session";

export async function actMetadata() {
  const config = getAuthConfig();
  return Response.json(
    {
      meta: {
        serverName: "Gorth Minecraft",
        implementationName: "Gorth",
        "feature.non_email_login": false,
        "feature.enable_profile_key": false,
      },
      skinDomains: [new URL(config.origin).hostname],
      signaturePublickey: minecraftPublicKey(),
    },
    { status: 200 },
  );
}
export async function actNativeProfile(context: Event) {
  return Response.json(
    { profile: await getMinecraftProfileServices(context.get("user").id) },
    { status: 200 },
  );
}
export async function actIssueGameSession(context: Event) {
  const input = issueGameSessionSchema.parse(
    await readJson(context.req.raw, 1024),
  );
  return Response.json(
    await issueGameSessionServices(
      context.get("user").id,
      context.get("minecraftNativeSessionId"),
      input.clientToken,
    ),
    { status: 200 },
  );
}
export async function actRefreshGameSession(context: Event) {
  const input = gameTokenInputSchema.parse(await readJson(context.req.raw, 2048));
  return Response.json(
    await refreshGameSessionServices(
      input.accessToken,
      input.clientToken,
      input.selectedProfile,
    ),
    { status: 200 },
  );
}
export async function actValidateGameSession(context: Event) {
  const input = gameTokenInputSchema.parse(await readJson(context.req.raw, 1024));
  await getValidGameSessionServices(input.accessToken, input.clientToken);
  return new Response(null, { status: 204 });
}
export async function actInvalidateGameSession(context: Event) {
  const input = gameTokenInputSchema.parse(await readJson(context.req.raw, 1024));
  await invalidateGameSessionServices(input.accessToken);
  return new Response(null, { status: 204 });
}
export async function actJoinMinecraft(context: Event) {
  const input = gameJoinSchema.parse(await readJson(context.req.raw, 2048));
  await joinMinecraftServices(input);
  return new Response(null, { status: 204 });
}
export async function actHasJoinedMinecraft(context: Event) {
  const input = gameHasJoinedSchema.parse(
    Object.fromEntries(new URL(context.req.raw.url).searchParams),
  );
  const profile = await hasJoinedMinecraftServices(
    input.username,
    input.serverId,
    input.ip,
  );
  return profile
    ? Response.json(profile, { status: 200 })
    : new Response(null, { status: 204 });
}
export async function actGetMinecraftProfile(context: Event) {
  const id = gameUuidSchema.parse(context.req.param("id"));
  const profile = await getSignedMinecraftProfileServices(
    id,
    new URL(context.req.raw.url).searchParams.get("unsigned") !== "false",
  );
  return profile
    ? Response.json(profile, { status: 200 })
    : new Response(null, { status: 204 });
}
export async function actGetMinecraftTexture(context: Event) {
  const id = context.req.param("checksum");
  if (!id || !/^[a-f0-9]{64}$/.test(id))
    throw new RequestError(404, "Texture not found.");
  const bytes = await getMinecraftTextureServices(id);
  if (!bytes) throw new RequestError(404, "Texture not found.");
  return new Response(new Uint8Array(bytes), {
    status: 200,
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'",
    },
  });
}
export async function actLookupMinecraftProfiles(context: Event) {
  const names = gameNamesSchema.parse(await readJson(context.req.raw, 4096));
  return Response.json(await lookupMinecraftProfilesServices(names), {
    status: 200,
  });
}

export function actRejectLegacyAuthenticate(context: Event) {
  return context.json(
    {
      error: "ForbiddenOperationException",
      errorMessage: "Use Gorth SSO through the native Gorth Launcher.",
    },
    403,
  );
}

export function actRejectLegacySignOut(context: Event) {
  return context.json(
    {
      error: "ForbiddenOperationException",
      errorMessage: "Use native Gorth sign out.",
    },
    403,
  );
}
