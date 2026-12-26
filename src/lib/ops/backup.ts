/**
 * Daily database backup (migration 019, 15 Dec 2026).
 *
 * The free Supabase plan keeps no backups we can download, so the site makes its own: once a day
 * (Vietnam date) the server reads every table in `public`, the sign-in accounts (with password hashes,
 * so people keep their passwords after a restore) and the files in Storage, and writes one gzipped JSON
 * file to BACKUP_DIR (default ~/aenglish-backups: outside public_html, so it is never served). Hostinger's
 * own daily account backup then copies that folder too, so there are two copies in two places.
 * The newest 30 days are kept. Each run is logged in `backup_runs`; a failed run emails the owner.
 * On Sundays (and on demand) a restore check loads the newest file into scratch copies of the tables
 * (schema backup_check, never the real tables) and compares the row counts.
 *
 * Restore: scripts/ops/restore-backup.ts, explained in docs/BACKUP-RESTORE.md.
 */
import { constants } from "node:fs";
import { mkdir, open, readdir, readFile, rename, rm, stat, unlink, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { gunzip, gzip } from "node:zlib";
import { DEMO } from "@/lib/demo/mode";
import { approvalEmail, mailReady, sendMail } from "@/lib/mail";
import { createAdminClient } from "@/lib/supabase/server";
import { cleanupOldRecordings } from "./recordings-cleanup";

const gz = promisify(gzip);
const gunz = promisify(gunzip);
const HOUR = 3_600_000;
const PAGE = 1000;
const STORAGE_LIMIT = 100 * 1024 * 1024; // files bigger than this in total are listed, not copied

export const BACKUP_PREFIX = "aenglish-backup-";
export const FILE_RE = /^aenglish-backup-\d{4}-\d{2}-\d{2}-\d{4}\.json\.gz$/;

export function backupDir() {
  return process.env.BACKUP_DIR || path.join(os.homedir(), "aenglish-backups");
}
const keepDays = () => Math.max(7, Number(process.env.BACKUP_KEEP_DAYS ?? 30) || 30);
/** Vietnam date and time, e.g. "2026-12-15" and "1105". */
export function vnStamp(now = Date.now()) {
  const iso = new Date(now + 7 * HOUR).toISOString();
  return { day: iso.slice(0, 10), hm: iso.slice(11, 16).replace(":", ""), weekday: new Date(now + 7 * HOUR).getUTCDay() };
}

export type TableDump = { name: string; pk: string[] | null; rows: Record<string, unknown>[] };
export type StorageFile = { bucket: string; path: string; size: number; content_base64?: string };
export type Snapshot = {
  format: "aenglish-backup";
  version: 1;
  created_at: string;
  source: string;
  tables: TableDump[];
  auth_users: Record<string, unknown>[];
  storage: StorageFile[];
  warnings: string[];
};
export type RunResult = { ok: boolean; file?: string; size?: number; counts?: Record<string, number>; error?: string; skipped?: string };

type Admin = ReturnType<typeof createAdminClient>;

async function dumpTable(admin: Admin, name: string, pk: string[] | null): Promise<Record<string, unknown>[]> {
  const rows: Record<string, unknown>[] = [];
  for (let from = 0; ; from += PAGE) {
    let q = admin.from(name).select("*");
    for (const col of pk ?? []) q = q.order(col, { ascending: true });
    const { data, error } = await q.range(from, from + PAGE - 1);
    if (error) throw new Error(`table ${name}: ${error.message}`);
    rows.push(...((data ?? []) as Record<string, unknown>[]));
    if (!data || data.length < PAGE) break;
  }
  return rows;
}

async function listBucket(admin: Admin, bucket: string, prefix = "", out: { path: string; size: number }[] = []) {
  for (let offset = 0; ; offset += PAGE) {
    const { data, error } = await admin.storage.from(bucket).list(prefix, { limit: PAGE, offset });
    if (error) throw new Error(`storage ${bucket}: ${error.message}`);
    for (const item of data ?? []) {
      const full = prefix ? `${prefix}/${item.name}` : item.name;
      // Folders have no id.
      if (item.id === null) await listBucket(admin, bucket, full, out);
      else out.push({ path: full, size: Number((item.metadata as { size?: number } | null)?.size ?? 0) });
    }
    if (!data || data.length < PAGE) break;
  }
  return out;
}

/** Reads everything into one snapshot object. */
export async function takeSnapshot(admin: Admin): Promise<Snapshot> {
  const warnings: string[] = [];
  const { data: names, error } = await admin.rpc("backup_table_names");
  if (error) throw new Error(`the backup needs database update 019 (${error.message})`);
  const tables: TableDump[] = [];
  for (const t of (names ?? []) as { name: string; pk: string[] | null }[]) {
    tables.push({ name: t.name, pk: t.pk, rows: await dumpTable(admin, t.name, t.pk) });
  }
  const users = await admin.rpc("backup_auth_users");
  if (users.error) throw new Error(`accounts: ${users.error.message}`);

  const storage: StorageFile[] = [];
  const { data: buckets, error: bErr } = await admin.storage.listBuckets();
  if (bErr) warnings.push(`Storage could not be listed: ${bErr.message}`);
  let total = 0;
  for (const b of buckets ?? []) {
    // Speaking recordings are short-lived (deleted after six months) and large, so backups leave them out.
    if (b.id === "speaking") continue;
    for (const f of await listBucket(admin, b.id)) {
      const entry: StorageFile = { bucket: b.id, path: f.path, size: f.size };
      if (total + f.size <= STORAGE_LIMIT) {
        const { data: blob, error: dErr } = await admin.storage.from(b.id).download(f.path);
        if (dErr || !blob) warnings.push(`Could not copy ${b.id}/${f.path}: ${dErr?.message ?? "no data"}`);
        else {
          entry.content_base64 = Buffer.from(await blob.arrayBuffer()).toString("base64");
          total += f.size;
        }
      } else warnings.push(`Not copied (over ${STORAGE_LIMIT / 1024 / 1024} MB of files): ${b.id}/${f.path}`);
      storage.push(entry);
    }
  }
  return {
    format: "aenglish-backup",
    version: 1,
    created_at: new Date().toISOString(),
    source: new URL(process.env.NEXT_PUBLIC_SUPABASE_URL || "http://unknown").host,
    tables,
    auth_users: (users.data ?? []) as Record<string, unknown>[],
    storage,
    warnings,
  };
}

export function countsOf(s: Snapshot) {
  const counts: Record<string, number> = Object.fromEntries(s.tables.map((t) => [t.name, t.rows.length]));
  counts["auth.users"] = s.auth_users.length;
  counts["storage files"] = s.storage.length;
  return counts;
}

export async function readBackup(file: string): Promise<Snapshot> {
  const snap = JSON.parse((await gunz(await readFile(file))).toString("utf8")) as Snapshot;
  if (snap?.format !== "aenglish-backup") throw new Error("This is not an Aenglish backup file.");
  return snap;
}

export async function listBackups() {
  const dir = backupDir();
  let names: string[] = [];
  try {
    names = (await readdir(dir)).filter((n) => FILE_RE.test(n));
  } catch {
    return { dir, files: [] as { name: string; size: number; mtime: Date }[] };
  }
  // Read the fields one by one: on Node 22 a Stats object's dates are getters, so spreading it
  // ({ ...stat }) leaves mtime undefined. That broke every daily backup from 21 Dec 2026 (the first day
  // with more than 7 files, when prune() first looked at mtime).
  const files = await Promise.all(
    names.map(async (name) => {
      const s = await stat(path.join(dir, name));
      return { name, size: s.size, mtime: new Date(s.mtimeMs) };
    }),
  );
  return { dir, files: files.sort((a, b) => b.name.localeCompare(a.name)) };
}

async function prune() {
  const { dir, files } = await listBackups();
  const cutoff = Date.now() - keepDays() * 24 * HOUR;
  // Always keep the newest 7, however old.
  for (const f of files.slice(7)) if (f.mtime.getTime() < cutoff) await unlink(path.join(dir, f.name)).catch(() => {});
}

/** One backup at a time per machine: a lock file that goes stale after 2 hours. */
async function withLock<T>(fn: () => Promise<T>): Promise<T | null> {
  const dir = backupDir();
  await mkdir(dir, { recursive: true, mode: 0o700 });
  const lock = path.join(dir, ".lock");
  try {
    const h = await open(lock, constants.O_CREAT | constants.O_EXCL | constants.O_WRONLY, 0o600);
    await h.close();
  } catch {
    const age = Date.now() - (await stat(lock).catch(() => ({ mtimeMs: 0 }))).mtimeMs;
    if (age < 2 * HOUR) return null;
    await rm(lock, { force: true });
    return withLock(fn);
  }
  try {
    return await fn();
  } finally {
    await rm(lock, { force: true });
  }
}

let lastAlertDay = "";
async function alertFailure(message: string) {
  const to = (process.env.ERROR_ALERT_EMAIL || approvalEmail()).trim();
  const day = vnStamp().day;
  if (!to || !mailReady() || lastAlertDay === day) return;
  lastAlertDay = day;
  const text = `The daily database backup of aenglish.online did not work (${day}).\n\nReason: ${message.slice(0, 400)}\n\nThe site itself is fine. Open Admin > Backups to try again.`;
  await sendMail(to, "Aenglish: the daily backup did not work", text, `<p>${text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/\n/g, "<br>")}</p>`);
}

/** Make a backup now. trigger: "daily" | "manual". */
export async function runBackup(trigger: "daily" | "manual" = "daily"): Promise<RunResult> {
  if (DEMO) return { ok: false, skipped: "Demo mode has no database to back up." };
  const admin = createAdminClient();
  const out = await withLock(async (): Promise<RunResult> => {
    const log = await admin.from("backup_runs").insert({ trigger }).select("id").single();
    const runId = (log.data?.id as string | undefined) ?? null;
    try {
      const snap = await takeSnapshot(admin);
      const { day, hm } = vnStamp();
      const name = `${BACKUP_PREFIX}${day}-${hm}.json.gz`;
      const dir = backupDir();
      const body = await gz(Buffer.from(JSON.stringify(snap)), { level: 9 });
      const tmp = path.join(dir, `.${name}.tmp`);
      await writeFile(tmp, body, { mode: 0o600 });
      await rename(tmp, path.join(dir, name));
      await prune();
      const counts = countsOf(snap);
      if (runId) {
        await admin
          .from("backup_runs")
          .update({ status: "done", finished_at: new Date().toISOString(), file_name: name, size_bytes: body.length, counts, error: snap.warnings.length ? snap.warnings.slice(0, 20).join("\n") : null })
          .eq("id", runId);
      }
      return { ok: true, file: name, size: body.length, counts };
    } catch (e) {
      const error = e instanceof Error ? e.message : String(e);
      if (runId) await admin.from("backup_runs").update({ status: "failed", finished_at: new Date().toISOString(), error }).eq("id", runId);
      await alertFailure(error);
      return { ok: false, error };
    }
  }).catch(async (e: unknown) => {
    // The folder itself could not be used (e.g. no permission).
    const error = `backup folder ${backupDir()}: ${e instanceof Error ? e.message : String(e)}`;
    await alertFailure(error);
    return { ok: false, error } as RunResult;
  });
  return out ?? { ok: false, skipped: "Another backup is running right now." };
}

export type RestoreCheck = { ok: boolean; file: string; checked_at: string; tables: number; rows: number; problems: string[] };

/** Load a backup file into scratch copies of the tables and compare the row counts. Never touches the real tables. */
export async function restoreCheck(fileName?: string): Promise<RestoreCheck> {
  const admin = createAdminClient();
  const { dir, files } = await listBackups();
  const name = fileName && FILE_RE.test(fileName) ? fileName : files[0]?.name;
  const result: RestoreCheck = { ok: false, file: name ?? "", checked_at: new Date().toISOString(), tables: 0, rows: 0, problems: [] };
  if (!name) {
    result.problems.push("No backup file found.");
    return result;
  }
  try {
    const snap = await readBackup(path.join(dir, name));
    await admin.rpc("backup_restore_check_done");
    for (const t of snap.tables) {
      let loaded = 0;
      for (let i = 0; i < t.rows.length || i === 0; i += 500) {
        const { data, error } = await admin.rpc("backup_restore_check_table", { t: t.name, rows: t.rows.slice(i, i + 500) });
        if (error) {
          result.problems.push(`${t.name}: ${error.message}`);
          break;
        }
        loaded += Number(data ?? 0);
        if (t.rows.length === 0) break;
      }
      if (loaded !== t.rows.length && !result.problems.some((p) => p.startsWith(`${t.name}:`))) result.problems.push(`${t.name}: ${loaded} of ${t.rows.length} rows loaded`);
      result.tables++;
      result.rows += loaded;
    }
    if (!snap.auth_users.length) result.problems.push("The file has no sign-in accounts.");
    if (snap.auth_users.some((u) => !u.id || !u.email)) result.problems.push("Some accounts have no id or email.");
    result.ok = result.problems.length === 0;
  } catch (e) {
    result.problems.push(e instanceof Error ? e.message : String(e));
  } finally {
    await admin.rpc("backup_restore_check_done");
  }
  await admin.from("backup_runs").update({ restore_check: result }).eq("file_name", name);
  return result;
}

/**
 * True when today's backup is done: its file exists and its run was logged as done. A file whose run
 * failed after it was written (as happened 21 to 25 Dec 2026) no longer counts, so the next hourly
 * check makes a new one. After 3 failed runs in one day it stops trying until the next day.
 */
async function todaysBackupDone(day: string) {
  const { files } = await listBackups();
  const today = new Set(files.filter((f) => f.name.startsWith(`${BACKUP_PREFIX}${day}-`)).map((f) => f.name));
  const since = new Date(`${day}T00:00:00+07:00`).toISOString();
  const { data, error } = await createAdminClient().from("backup_runs").select("status, file_name").gte("started_at", since);
  // If the log can't be read, go by the file alone rather than retry every hour.
  if (error) return today.size > 0;
  const runs = (data ?? []) as { status: string; file_name: string | null }[];
  if (runs.some((r) => r.status === "done" && r.file_name && today.has(r.file_name))) return true;
  return runs.filter((r) => r.status === "failed").length >= 3;
}

let started = false;
/** Called once when the server starts: checks every hour whether today's backup exists. */
export function startBackupSchedule() {
  if (started || DEMO || process.env.BACKUP_DISABLED === "1") return;
  started = true;
  let cleanedDay = "";
  const tick = async () => {
    try {
      const { day, weekday } = vnStamp();
      if (cleanedDay !== day) {
        cleanedDay = day;
        const n = await cleanupOldRecordings().catch(() => 0);
        if (n) console.log(`[recordings] deleted ${n} Speaking recordings older than six months`);
      }
      if (await todaysBackupDone(day)) return;
      const r = await runBackup("daily");
      // Sunday: also prove the new file restores.
      if (r.ok && r.file && weekday === 0) await restoreCheck(r.file);
    } catch (e) {
      console.error("[backup]", e instanceof Error ? e.message : e);
    }
  };
  setTimeout(() => void tick(), 5 * 60_000).unref?.();
  setInterval(() => void tick(), HOUR).unref?.();
}
