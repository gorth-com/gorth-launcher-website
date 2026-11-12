// Preserve the previous endpoint method contract, including OPTIONS/Allow.
export const endpointMethods: Record<string, string[]> = {
  "/auth/backchannel-logout": ["POST"],
  "/health": ["GET"],
  "/download/catalog": ["GET"],
  "/robots.txt": ["GET"],
  "/sitemap.xml": ["GET"],
  "/skin": ["GET", "POST", "DELETE"],
  "/skin/active": ["GET", "POST"],
  "/skin/file": ["GET"],
  "/profile": ["GET", "PATCH"],
  "/profile/friend": ["GET", "POST", "PATCH"],
  "/minecraft": ["GET"],
  "/minecraft/me": ["GET"],
  "/minecraft/session": ["POST"],
  "/minecraft/authserver/authenticate": ["POST"],
  "/minecraft/authserver/signout": ["POST"],
  "/minecraft/authserver/refresh": ["POST"],
  "/minecraft/authserver/validate": ["POST"],
  "/minecraft/authserver/invalidate": ["POST"],
  "/minecraft/sessionserver/session/minecraft/join": ["POST"],
  "/minecraft/sessionserver/session/minecraft/hasJoined": ["GET"],
  "/minecraft/api/profiles/minecraft": ["POST"],
};

export function methodPolicy(request: Request) {
  const path = new URL(request.url).pathname.replace(/\/$/, "") || "/";
  const methods =
    endpointMethods[path] ??
    (/^\/minecraft\/(?:texture\/[^/]+|sessionserver\/session\/minecraft\/profile\/[^/]+)$/.test(
      path,
    )
      ? ["GET"]
      : undefined);
  if (!methods) return;
  const allowed = [
    ...methods,
    ...(methods.includes("GET") ? ["HEAD"] : []),
    "OPTIONS",
  ].sort();
  if (request.method === "OPTIONS")
    return new Response(null, {
      status: 204,
      headers: { Allow: allowed.join(", ") },
    });
  if (!allowed.includes(request.method))
    return new Response(null, {
      status: 405,
      headers: { Allow: allowed.join(", ") },
    });
}
