export type SearchQuery = { q: string; limit: number; includeInactive: boolean };

export function parseQuery(query: Record<string, string | undefined>): SearchQuery {
  const q = (query.q ?? "").trim();
  const rawLimit = Number(query.limit ?? "50");

  const limit =
    Number.isFinite(rawLimit) && rawLimit > 0 ? Math.min(rawLimit, 100) : 50;

  const includeInactive = (query.includeInactive ?? "false") === "true";

  return { q, limit, includeInactive };
}
