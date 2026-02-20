export interface DB {
  query<T>(sql: string, params?: Record<string, unknown>): Promise<T[]>;
}

export const db: DB = {
  async query<T>(_sql: string, _params?: Record<string, unknown>): Promise<T[]> {
    return [];
  },
};
