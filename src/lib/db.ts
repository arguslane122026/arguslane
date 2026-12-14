import "server-only";
import { Pool } from "pg";

// One pool per server process. In development, keep it on globalThis so hot reloads
// don't open a new pool on every edit.
const globalForDb = globalThis as unknown as { pgPool?: Pool };

export function getPool(): Pool | null {
  if (!process.env.DATABASE_URL) return null;
  if (!globalForDb.pgPool) {
    globalForDb.pgPool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 5,
      idleTimeoutMillis: 30_000,
    });
  }
  return globalForDb.pgPool;
}
