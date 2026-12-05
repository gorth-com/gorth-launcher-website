import "@tanstack/react-start/server-only";
import type { Event } from "@/modules/utils/interface";
import { readJson } from "@gorth-com/principle/modules/http/hono";
import {
  profileUpdateSchema,
  friendshipInputSchema,
  friendshipActionSchema,
} from "@/schemas/profile";
import {
  rawGetProfile as getProfileServices,
  rawUpdateProfile as updateProfileServices,
  rawListFriends as listFriendsServices,
  rawRequestFriend as requestFriendServices,
  rawChangeFriend as changeFriendServices,
} from "@/models/minecraft-profile";
export async function actGetProfile(context: Event) {
  return Response.json(await getProfileServices(context.get("user").id), {
    status: 200,
  });
}
export async function actUpdateProfile(context: Event) {
  const input = profileUpdateSchema.parse(await readJson(context.req.raw, 2048));
  return Response.json(
    await updateProfileServices(context.get("user").id, input),
    { status: 200 },
  );
}
export async function actListFriends(context: Event) {
  return Response.json(
    { items: await listFriendsServices(context.get("user").id) },
    { status: 200 },
  );
}
export async function actRequestFriend(context: Event) {
  const input = friendshipInputSchema.parse(await readJson(context.req.raw, 512));
  await requestFriendServices(context.get("user").id, input.name);
  return new Response(null, { status: 201 });
}
export async function actChangeFriend(context: Event) {
  const input = friendshipActionSchema.parse(
    await readJson(context.req.raw, 512),
  );
  await changeFriendServices(context.get("user").id, input.id, input.action);
  return new Response(null, { status: 204 });
}
