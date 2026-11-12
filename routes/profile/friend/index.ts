import { createFileRoute } from "@tanstack/react-router";
import { requireAuth } from "@/middlewares/auth";
import {
  listFriends,
  requestFriend,
  changeFriend,
} from "@/controllers/profile";

export const Route = createFileRoute("/profile/friend/")({
  server: {
    handlers: ({ createHandlers }) =>
      createHandlers({
        GET: { middleware: [requireAuth()], handler: listFriends },
        HEAD: { middleware: [requireAuth()], handler: listFriends },
        POST: { middleware: [requireAuth(true)], handler: requestFriend },
        PATCH: { middleware: [requireAuth(true)], handler: changeFriend },
      }),
  },
});
