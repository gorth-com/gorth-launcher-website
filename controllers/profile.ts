import "@tanstack/react-start/server-only";
import type { ServerRequest } from "@/types/http";
import { readJson } from "@/lib/http/request";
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
export async function actGetProfile(event: ServerRequest) {
  return Response.json(await getProfileServices(event.context!.user!.id), {
    status: 200,
  });
}
export async function actUpdateProfile(event: ServerRequest) {
  const input = profileUpdateSchema.parse(await readJson(event.request, 2048));
  return Response.json(
    await updateProfileServices(event.context!.user!.id, input),
    { status: 200 },
  );
}
export async function actListFriends(event: ServerRequest) {
  return Response.json(
    { items: await listFriendsServices(event.context!.user!.id) },
    { status: 200 },
  );
}
export async function actRequestFriend(event: ServerRequest) {
  const input = friendshipInputSchema.parse(await readJson(event.request, 512));
  await requestFriendServices(event.context!.user!.id, input.name);
  return new Response(null, { status: 201 });
}
export async function actChangeFriend(event: ServerRequest) {
  const input = friendshipActionSchema.parse(
    await readJson(event.request, 512),
  );
  await changeFriendServices(event.context!.user!.id, input.id, input.action);
  return new Response(null, { status: 204 });
}
