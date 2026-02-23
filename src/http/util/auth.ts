type Auth = { userId: string; orgId: string; roles: string[] };

export function requireAuth(req: { headers: Record<string, string | undefined> }): Auth {
  // pretend gateway injects these headers
  const userId = req.headers["x-user-id"] ?? "anonymous";
  const orgId = req.headers["x-org-id"] ?? "public";
  const roles = (req.headers["x-roles"] ?? "").split(",").filter(Boolean);

  return { userId, orgId, roles };
}
