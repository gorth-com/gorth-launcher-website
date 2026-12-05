import { Hono } from "hono";
import {
  actGetMinecraftProfile,
  actGetMinecraftTexture,
  actHasJoinedMinecraft,
  actInvalidateGameSession,
  actIssueGameSession,
  actJoinMinecraft,
  actLookupMinecraftProfiles,
  actMetadata,
  actNativeProfile,
  actRefreshGameSession,
  actRejectLegacyAuthenticate,
  actRejectLegacySignOut,
  actValidateGameSession,
} from "@/controllers/minecraft";
import { requireNativeMinecraft } from "@/middlewares/minecraft";
import type { Binding } from "@/utils/interface";

export const minecraftRoutes = new Hono<Binding>();
minecraftRoutes.get("/", actMetadata);
minecraftRoutes.get("/me", requireNativeMinecraft(), actNativeProfile);
minecraftRoutes.post("/session", requireNativeMinecraft(), actIssueGameSession);
minecraftRoutes.get("/texture/:checksum", actGetMinecraftTexture);
minecraftRoutes.post("/authserver/authenticate", actRejectLegacyAuthenticate);
minecraftRoutes.post("/authserver/signout", actRejectLegacySignOut);
minecraftRoutes.post("/authserver/refresh", actRefreshGameSession);
minecraftRoutes.post("/authserver/validate", actValidateGameSession);
minecraftRoutes.post("/authserver/invalidate", actInvalidateGameSession);
minecraftRoutes.post("/sessionserver/session/minecraft/join", actJoinMinecraft);
minecraftRoutes.get(
  "/sessionserver/session/minecraft/hasJoined",
  actHasJoinedMinecraft,
);
minecraftRoutes.get(
  "/sessionserver/session/minecraft/profile/:id",
  actGetMinecraftProfile,
);
minecraftRoutes.post("/api/profiles/minecraft", actLookupMinecraftProfiles);
