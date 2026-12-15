/**
 * Restore an Aenglish backup file (made by src/lib/ops/backup.ts) into a Supabase project.
 *
 *   Look only (changes nothing):
 *     npx jiti scripts/ops/restore-backup.ts aenglish-backup-2026-12-15-0300.json.gz
 *   Restore:
 *     TARGET_SUPABASE_URL=https://xxxx.supabase.co TARGET_SERVICE_ROLE_KEY=... \
 *       npx jiti scripts/ops/restore-backup.ts aenglish-backup-2026-12-15-0300.json.gz --apply
 *
 * The target project must already have the schema: run supabase/schema.sql in its SQL Editor first
 * (for a fresh project). Order: sign-in accounts (same ids and password hashes, so everyone keeps
 * their password), then every table parents-first (upsert on the primary key, so running it twice is
 * safe), then Storage files. Steps are explained in docs/BACKUP-RESTORE.md.
 */
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { createClient } from "@supabase/supabase-js";

type Snapshot = {
  format: string;
  created_at: string;
  source: string;
  tables: { name: string; pk: string[] | null; rows: Record<string, unknown>[] }[];
  auth_users: Record<string, unknown>[];
  storage: { bucket: string; path: string; size: number; content_base64?: string }[];
  warnings: string[];
};

const [file, ...flags] = process.argv.slice(2);
if (!file) {
  console.error("Usage: npx jiti scripts/ops/restore-backup.ts <backup.json.gz> [--apply]");
  process.exit(1);
}
const snap = JSON.parse(gunzipSync(readFileSync(file)).toString("utf8")) as Snapshot;
if (snap.format !== "aenglish-backup") throw new Error("Not an Aenglish backup file.");

console.log(`Backup of ${snap.source}, made ${snap.created_at}`);
console.log(`  ${snap.auth_users.length} sign-in accounts`);
for (const t of snap.tables) console.log(`  ${t.name}: ${t.rows.length} rows`);
console.log(`  ${snap.storage.length} storage files (${snap.storage.filter((f) => f.content_base64).length} with content)`);
for (const w of snap.warnings) console.log(`  warning: ${w}`);

async function main() {
  if (!flags.includes("--apply")) {
    console.log("\nNothing was changed. Add --apply (with TARGET_SUPABASE_URL and TARGET_SERVICE_ROLE_KEY) to restore.");
    return;
  }
  const url = process.env.TARGET_SUPABASE_URL;
  const key = process.env.TARGET_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Set TARGET_SUPABASE_URL and TARGET_SERVICE_ROLE_KEY.");
  const db = createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } });
  console.log(`\nRestoring into ${new URL(url).host} …`);

  // 1. Accounts. A new account also gets an empty profile from the database trigger; step 2 overwrites it.
  let made = 0;
  for (const u of snap.auth_users) {
    const { error } = await db.auth.admin.createUser({
      id: u.id as string,
      email: (u.email as string | null) ?? undefined,
      phone: (u.phone as string | null) || undefined,
      password_hash: (u.encrypted_password as string | null) || undefined,
      email_confirm: Boolean(u.email_confirmed_at),
      user_metadata: (u.raw_user_meta_data as object | null) ?? {},
      app_metadata: (u.raw_app_meta_data as object | null) ?? {},
    });
    if (!error) made++;
    else if (!/already|exists|registered/i.test(error.message)) console.log(`  account ${u.email}: ${error.message}`);
  }
  console.log(`  accounts: ${made} created, ${snap.auth_users.length - made} already there or skipped`);

  // 2. Tables, parents first.
  for (const t of snap.tables) {
    let done = 0;
    for (let i = 0; i < t.rows.length; i += 500) {
      const chunk = t.rows.slice(i, i + 500);
      const q = t.pk?.length ? db.from(t.name).upsert(chunk, { onConflict: t.pk.join(",") }) : db.from(t.name).insert(chunk);
      const { error } = await q;
      if (error) {
        console.log(`  ${t.name}: ${error.message}`);
        break;
      }
      done += chunk.length;
    }
    console.log(`  ${t.name}: ${done}/${t.rows.length}`);
  }

  // 3. Storage files.
  let files = 0;
  for (const f of snap.storage) {
    if (!f.content_base64) continue;
    const { error } = await db.storage.from(f.bucket).upload(f.path, Buffer.from(f.content_base64, "base64"), { upsert: true });
    if (error) console.log(`  file ${f.bucket}/${f.path}: ${error.message}`);
    else files++;
  }
  console.log(`  storage files: ${files}`);
  console.log("\nFinished. Sign in on the site and check a few pages.");
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
