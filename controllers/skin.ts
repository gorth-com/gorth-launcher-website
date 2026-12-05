import "@tanstack/react-start/server-only";
import type { Event } from "@/modules/utils/interface";
import { z } from "@gorth-com/structure/cores/zod";
import { readBody, readJson, RequestError } from "@gorth-com/principle/modules/http/hono";
import { skinIdSchema, skinInputSchema } from "@/schemas/skin";
import { normalizeSkin } from "@/lib/skin/png";
import {
  rawListSkins as listSkinsServices,
  rawSaveSkin as saveSkinServices,
  rawDeleteSkin as deleteSkinServices,
  rawActivateSkin as activateSkinServices,
  rawGetSkin as getSkinServices,
} from "@/models/skin";

export async function actListSkins(context: Event) {
  const items = await listSkinsServices(context.get("user").id);
  return Response.json(
    { items },
    { status: 200, headers: { "Cache-Control": "no-store" } },
  );
}
export async function actSaveSkin(context: Event) {
  const contentType = context.req.raw.headers.get("content-type") ?? "";
  if (
    !contentType.startsWith("multipart/form-data;") ||
    contentType.length > 200
  )
    throw new RequestError(415, "Use a PNG upload form.");
  const bytes = await readBody(context.req.raw, 300 * 1024);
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
  const skin = await saveSkinServices(context.get("user").id, {
    ...input,
    ...png,
  });
  return Response.json(
    { skin },
    { status: 201, headers: { "Cache-Control": "no-store" } },
  );
}
export async function actDeleteSkin(context: Event) {
  const id = skinIdSchema.parse(
    new URL(context.req.raw.url).searchParams.get("id"),
  );
  await deleteSkinServices(context.get("user").id, id);
  return new Response(null, { status: 204 });
}
export async function actGetActiveSkin(context: Event) {
  const skin =
    (await listSkinsServices(context.get("user").id)).find(
      (item) => item.isActive,
    ) ?? null;
  return Response.json(
    { skin },
    { status: 200, headers: { "Cache-Control": "no-store" } },
  );
}
export async function actActivateSkin(context: Event) {
  const { id } = z
    .object({ id: skinIdSchema })
    .parse(await readJson(context.req.raw, 1024));
  await activateSkinServices(context.get("user").id, id);
  return new Response(null, { status: 204 });
}
export async function actGetSkin(context: Event) {
  const id = skinIdSchema.parse(
    new URL(context.req.raw.url).searchParams.get("id"),
  );
  const skin = await getSkinServices(context.get("user").id, id);
  const disposition =
    new URL(context.req.raw.url).searchParams.get("preview") === "1"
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
