#!/usr/bin/env node
/**
 * Local PostgreSQL helper. Data lives in db/.pgdata (git-ignored).
 *
 *   npm run db:setup     create the database cluster, start it, create the database, run migrations
 *   npm run db:start     start the local server
 *   npm run db:stop      stop the local server
 *   npm run db:status    show whether it is running
 *   npm run db:migrate   apply any new files in db/migrations
 */
import { execFileSync, execSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import pg from "pg";

const root = path.resolve(import.meta.dirname, "..");
const dataDir = path.join(root, "db", ".pgdata");
const migrationsDir = path.join(root, "db", "migrations");
const PORT = "5432";
const DB_NAME = "arguslane";

if (existsSync(path.join(root, ".env.local"))) process.loadEnvFile(path.join(root, ".env.local"));

function pgBin(name) {
  try {
    const prefix = execSync("brew --prefix postgresql@17", { encoding: "utf8" }).trim();
    return path.join(prefix, "bin", name);
  } catch {
    return name; // fall back to PATH
  }
}

const run = (bin, args) => {
  const exe = pgBin(bin);
  if (exe.includes("/") && !existsSync(exe)) {
    console.error(`PostgreSQL is not installed yet (${exe} not found).`);
    console.error("Install it with: brew install postgresql@17   then run this command again.");
    process.exit(1);
  }
  return execFileSync(exe, args, { stdio: "inherit" });
};
const isRunning = () => {
  try {
    execFileSync(pgBin("pg_ctl"), ["-D", dataDir, "status"], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
};

function start() {
  if (isRunning()) return console.log("PostgreSQL is already running.");
  run("pg_ctl", ["-D", dataDir, "-l", path.join(dataDir, "server.log"), "-o", `-p ${PORT} -k /tmp`, "-w", "start"]);
}

function stop() {
  if (!isRunning()) return console.log("PostgreSQL is not running.");
  run("pg_ctl", ["-D", dataDir, "-m", "fast", "stop"]);
}

async function migrate() {
  const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  try {
    await client.query(
      "CREATE TABLE IF NOT EXISTS schema_migrations (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())",
    );
    const done = new Set((await client.query("SELECT name FROM schema_migrations")).rows.map((r) => r.name));
    const files = readdirSync(migrationsDir).filter((f) => f.endsWith(".sql")).sort();
    let applied = 0;
    for (const file of files) {
      if (done.has(file)) continue;
      const sql = readFileSync(path.join(migrationsDir, file), "utf8");
      await client.query("BEGIN");
      try {
        await client.query(sql);
        await client.query("INSERT INTO schema_migrations (name) VALUES ($1)", [file]);
        await client.query("COMMIT");
        console.log(`Applied ${file}`);
        applied++;
      } catch (err) {
        await client.query("ROLLBACK");
        throw new Error(`Migration ${file} failed: ${err.message}`);
      }
    }
    if (!applied) console.log("Database is up to date.");
  } finally {
    await client.end();
  }
}

async function setup() {
  if (!existsSync(path.join(dataDir, "PG_VERSION"))) {
    run("initdb", ["-D", dataDir, "-U", "postgres", "--auth=trust", "-E", "UTF8"]);
  }
  start();
  try {
    run("createdb", ["-h", "localhost", "-p", PORT, "-U", "postgres", DB_NAME]);
  } catch {
    console.log(`Database "${DB_NAME}" already exists.`);
  }
  await migrate();
}

const cmd = process.argv[2];
const commands = { setup, start, stop, migrate, status: () => console.log(isRunning() ? "running" : "stopped") };
if (!commands[cmd]) {
  console.error(`Usage: node scripts/db.mjs <${Object.keys(commands).join("|")}>`);
  process.exit(1);
}
await commands[cmd]();
