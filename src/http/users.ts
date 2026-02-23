import { UserSearchService } from "../services/userSearch";
import { parseQuery } from "./util/parseQuery";
import { requireAuth } from "./util/auth";
import { logger } from "../util/logger";

type Request = {
  query: Record<string, string | undefined>;
  headers: Record<string, string | undefined>;
};
type Response = { json: (body: unknown) => void };

const svc = new UserSearchService();

export async function searchUsers(req: Request, res: Response) {
  const auth = requireAuth(req); // returns { userId, orgId, roles: string[] }
  const q = parseQuery(req.query);

  logger.info("users_search_request", {
    requestId: req.headers["x-request-id"] ?? "unknown",
    orgId: auth.orgId,
    limit: q.limit,
    includeInactive: q.includeInactive,
  });

  const results = await svc.search({
    orgId: auth.orgId,
    q: q.q,
    limit: q.limit,
    includeInactive: q.includeInactive,
  });

  return res.json({ count: results.length, results });
}
