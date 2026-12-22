import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { beforeAll, describe, expect, it } from "vitest";

// Real Postgres in memory, with a small stand-in for Supabase's auth schema.
const db = new PGlite();
const A = "00000000-0000-0000-0000-00000000000a";
const B = "00000000-0000-0000-0000-00000000000b";
let workspaceA = "";

const actAs = (id: string) => db.exec(`reset role; set request.sub = '${id}'; set role authenticated;`);
const count = async (table: string) => (await db.query<{ n: number }>(`select count(*)::int n from ${table}`)).rows[0]?.n;

beforeAll(async () => {
  await db.exec(`create role anon; create role authenticated; create role service_role;
    create schema auth; create table auth.users (id uuid primary key, raw_user_meta_data jsonb);
    create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.sub', true), '')::uuid $$;
    grant usage on schema public, auth to anon, authenticated;`);
  await db.exec(readFileSync("supabase/migrations/0001_init.sql", "utf8"));
  await db.exec(`insert into auth.users values ('${A}', '{}'), ('${B}', '{}')`);
  workspaceA = (await db.query<{ id: string }>(`select id from workspaces where created_by = '${A}'`)).rows[0]!.id;
}, 30000);

describe("row level security", () => {
  it("shows each user only their own workspace and metrics", async () => {
    await actAs(B);
    expect(await count("workspaces")).toBe(1);
    expect(await count("daily_metrics")).toBe(180);
    expect(await count(`daily_metrics where workspace_id = '${workspaceA}'`)).toBe(0);
  });

  it("blocks writing into, or joining, another workspace", async () => {
    await actAs(B);
    await expect(db.query(`insert into projects (workspace_id, name) values ('${workspaceA}', 'x')`)).rejects.toThrow(/row-level security/);
    await expect(db.query(`insert into workspace_members values ('${workspaceA}', '${B}', 'admin')`)).rejects.toThrow(/row-level security/);
  });

  it("stops a viewer writing", async () => {
    await db.exec(`reset role; insert into workspace_members values ('${workspaceA}', '${B}', 'viewer')`);
    await actAs(B);
    await expect(db.query(`insert into projects (workspace_id, name) values ('${workspaceA}', 'x')`)).rejects.toThrow(/row-level security/);
  });
});

describe("AI rate limit", () => {
  it("blocks requests over the limit", async () => {
    await db.exec("reset role;" + readFileSync("supabase/migrations/0002_ai_rate_limit.sql", "utf8"));
    await actAs(A);
    const take = async () => (await db.query<{ ok: boolean }>("select take_ai_slot(2) ok")).rows[0]?.ok;
    expect([await take(), await take(), await take()]).toEqual([true, true, false]);
  });
});

describe("adding members", () => {
  it("lets only owners and admins add, and logs it", async () => {
    const C = "00000000-0000-0000-0000-00000000000c";
    await db.exec(`reset role; alter table auth.users add column email text; insert into auth.users values ('${C}', '{}', 'c@example.com')`);
    await db.exec(readFileSync("supabase/migrations/0003_interactions.sql", "utf8"));
    const add = `select add_member('${workspaceA}', 'c@example.com', 'viewer')`;
    await actAs(B);
    await expect(db.query(add)).rejects.toThrow(/not allowed/);
    await actAs(A);
    await db.query(add);
    expect(await count(`activities where action = 'Member added' and workspace_id = '${workspaceA}'`)).toBe(1);
  });
});
