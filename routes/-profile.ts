import { Hono } from "hono";
import {
  actChangeFriend,
  actGetProfile,
  actListFriends,
  actRequestFriend,
  actUpdateProfile,
} from "@/controllers/profile";
import { requireAuth } from "@/middlewares/auth";
import type { Binding } from "@/utils/interface";

export const profileRoutes = new Hono<Binding>();
profileRoutes.get("/", requireAuth(), actGetProfile);
profileRoutes.patch("/", requireAuth(true), actUpdateProfile);
profileRoutes.get("/friend", requireAuth(), actListFriends);
profileRoutes.post("/friend", requireAuth(true), actRequestFriend);
profileRoutes.patch("/friend", requireAuth(true), actChangeFriend);
