/**
 * Deletes Speaking recordings older than KEEP_DAYS (about six months) from the private "speaking" bucket.
 * Runs once a day from the backup timer, with the service role, through the Storage API (never by deleting rows).
 */
import { KEEP_DAYS, SPEAKING_BUCKET } from "@/lib/speaking/recordings";
import { createAdminClient } from "@/lib/supabase/server";

type Item = { name: string; id: string | null; created_at?: string | null };

async function list(admin: ReturnType<typeof createAdminClient>, prefix: string): Promise<Item[]> {
  const out: Item[] = [];
  for (let offset = 0; offset < 50_000; offset += 1000) {
    const { data, error } = await admin.storage.from(SPEAKING_BUCKET).list(prefix, { limit: 1000, offset });
    if (error || !data?.length) break;
    out.push(...(data as Item[]));
    if (data.length < 1000) break;
  }
  return out;
}

export async function cleanupOldRecordings(now = Date.now()): Promise<number> {
  const admin = createAdminClient();
  const cutoff = now - KEEP_DAYS * 24 * 3600_000;
  const old: string[] = [];
  for (const student of await list(admin, "")) {
    if (student.id !== null) continue; // folders have no id
    for (const attempt of await list(admin, student.name)) {
      if (attempt.id !== null) continue;
      for (const f of await list(admin, `${student.name}/${attempt.name}`)) {
        if (f.id && f.created_at && new Date(f.created_at).getTime() < cutoff) old.push(`${student.name}/${attempt.name}/${f.name}`);
      }
    }
  }
  for (let i = 0; i < old.length; i += 100) await admin.storage.from(SPEAKING_BUCKET).remove(old.slice(i, i + 100));
  return old.length;
}
