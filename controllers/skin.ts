import "@tanstack/react-start/server-only";
import type { ServerRequest } from "@/types/http";
import { z } from "@gorth-com/structure/cores/zod";
import { readBody, readJson, RequestError } from "@/lib/http/request";
import { skinIdSchema, skinInputSchema } from "@/schemas/skin";
import { normalizeSkin } from "@/lib/skin/png";
import {
  rawListSkins as listSkinsServices,
  rawSaveSkin as saveSkinServices,
  rawDeleteSkin as deleteSkinServices,
  rawActivateSkin as activateSkinServices,
  rawGetSkin as getSkinServices,
} from "@/models/skin";

export async function actListSkins(event: ServerRequest) {
  const items = await listSkinsServices(event.context!.user!.id);
  return Response.json(
    { items },
    { status: 200, headers: { "Cache-Control": "no-store" } },
  );
}
export async function actSaveSkin(event: ServerRequest) {
  const contentType = event.request.headers.get("content-type") ?? "";
  if (
    !contentType.startsWith("multipart/form-data;") ||
    contentType.length > 200
  )
    throw new RequestError(415, "Use a PNG upload form.");
  const bytes = await readBody(event.request, 300 * 1024);
  let form: FormData;
  try {
    form = await new Response(new Uint8Array(bytes), {
      headers: { "Content-Type": contentType },
    }).formData();
  } catch {
    throw new RequestError(400, "Invalid upload form.");
  }
  const input = skinInputSchema.parse({
    name: form.get("name"),
    model: form.get("model"),
  });
  const file = form.get("file");
  if (!(file instanceof File) || file.type !== "image/png" || !file.size)
    throw new RequestError(400, "Choose a PNG skin.");
  const png = normalizeSkin(Buffer.from(await file.arrayBuffer()), input.model);
  const skin = await saveSkinServices(event.context!.user!.id, {
    ...input,
    ...png,
  });
  return Response.json(
    { skin },
    { status: 201, headers: { "Cache-Control": "no-store" } },
  );
}
export async function actDeleteSkin(event: ServerRequest) {
  const id = skinIdSchema.parse(
    new URL(event.request.url).searchParams.get("id"),
  );
  await deleteSkinServices(event.context!.user!.id, id);
  return new Response(null, { status: 204 });
}
export async function actGetActiveSkin(event: ServerRequest) {
  const skin =
    (await listSkinsServices(event.context!.user!.id)).find(
      (item) => item.isActive,
    ) ?? null;
  return Response.json(
    { skin },
    { status: 200, headers: { "Cache-Control": "no-store" } },
  );
}
export async function actActivateSkin(event: ServerRequest) {
  const { id } = z
    .object({ id: skinIdSchema })
    .parse(await readJson(event.request, 1024));
  await activateSkinServices(event.context!.user!.id, id);
  return new Response(null, { status: 204 });
}
export async function actGetSkin(event: ServerRequest) {
  const id = skinIdSchema.parse(
    new URL(event.request.url).searchParams.get("id"),
  );
  const skin = await getSkinServices(event.context!.user!.id, id);
  const disposition =
    new URL(event.request.url).searchParams.get("preview") === "1"
      ? "inline"
      : "attachment";
  return new Response(new Uint8Array(Buffer.from(skin.pngBase64, "base64")), {
    status: 200,
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "private, no-store",
      "Content-Disposition":
        disposition + '; filename="gorth-skin-' + skin.id + '.png"',
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'",
    },
  });
}
