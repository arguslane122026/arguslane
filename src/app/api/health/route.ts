import { connection } from "next/server";
import { getPool } from "@/lib/db";

/** Uptime check: reports whether the database is reachable. */
export async function GET() {
  await connection();
  const pool = getPool();
  if (!pool) return Response.json({ ok: false, database: "not configured" }, { status: 503 });
  try {
    await pool.query("SELECT 1");
    return Response.json({ ok: true, database: "up" });
  } catch {
    return Response.json({ ok: false, database: "down" }, { status: 503 });
  }
}
