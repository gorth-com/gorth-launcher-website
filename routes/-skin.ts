import { Hono } from "hono";
import {
  actActivateSkin,
  actDeleteSkin,
  actGetActiveSkin,
  actGetSkin,
  actListSkins,
  actSaveSkin,
} from "@/controllers/skin";
import { requireAuth } from "@/middlewares/auth";
import type { Binding } from "@/utils/interface";

export const skinRoutes = new Hono<Binding>();
skinRoutes.get("/", requireAuth(), actListSkins);
skinRoutes.post("/", requireAuth(true), actSaveSkin);
skinRoutes.delete("/", requireAuth(true), actDeleteSkin);
skinRoutes.get("/active", requireAuth(), actGetActiveSkin);
skinRoutes.post("/active", requireAuth(true), actActivateSkin);
skinRoutes.get("/file", requireAuth(), actGetSkin);
