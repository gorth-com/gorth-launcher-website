import { createFileRoute } from "@tanstack/react-router";
import { requireAuth } from "@/middlewares/auth";
import {
  actListFriends,
  actRequestFriend,
  actChangeFriend,
} from "@/controllers/profile";

export const Route = createFileRoute("/profile/friend/")({
  server: {
    handlers: ({ createHandlers }) =>
      createHandlers({
        GET: { middleware: [requireAuth()], handler: actListFriends },
        HEAD: { middleware: [requireAuth()], handler: actListFriends },
        POST: { middleware: [requireAuth(true)], handler: actRequestFriend },
        PATCH: { middleware: [requireAuth(true)], handler: actChangeFriend },
      }),
  },
});
