import { db } from "../storage/db";
import { logger } from "../util/logger";

export type UserRow = {
  id: number;
  org_id: string;
  email: string;
  full_name: string;
  is_active: number;
};

export type UserResult = {
  id: number;
  email: string;
  fullName: string;
  active: boolean;
  team: string | null;
};

type Input = { orgId: string; q: string; limit: number; includeInactive: boolean };

export class UserSearchService {
  async search(input: Input): Promise<UserResult[]> {
    const normalized = input.q.toLowerCase();

    const where: string[] = ["org_id = :orgId"];
    const params: Record<string, unknown> = { orgId: input.orgId, limit: input.limit };

    if (normalized.length > 0) {
      where.push("(full_name LIKE :pattern OR email LIKE :pattern)");
      params.pattern = `%${normalized}%`;
    }

    if (!input.includeInactive) {
      where.push("is_active = 1");
    }

    let sql = "SELECT id, org_id, email, full_name, is_active FROM users";
    sql += " WHERE " + where.join(" AND ");
    sql += " ORDER BY last_login DESC LIMIT :limit";

    const rows = await db.query<UserRow>(sql, params);

    const results: UserResult[] = [];
    for (const r of rows) {
      const teamRows = await db.query<{ team_name: string }>(
        "SELECT team_name FROM teams WHERE org_id = :orgId AND user_id = :id",
        { orgId: input.orgId, id: r.id }
      );

      results.push({
        id: r.id,
        email: r.email,
        fullName: r.full_name,
        active: Boolean(r.is_active),
        team: teamRows.length ? teamRows[0].team_name : null,
      });
    }

    logger.info("users_search_done", { orgId: input.orgId, returned: results.length });
    return results;
  }
}
