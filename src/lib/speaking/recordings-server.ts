import { createClient } from "@/lib/supabase/server";
import { SPEAKING_BUCKET } from "./recordings";

/** Signed links (1 hour) to an attempt's recordings, by answer number. Storage policies decide who may see them. */
export async function recordingLinks(supabase: Awaited<ReturnType<typeof createClient>>, userId: string, attemptId: string): Promise<Map<number, string>> {
  const out = new Map<number, string>();
  try {
    const folder = `${userId}/${attemptId}`;
    const { data, error } = await supabase.storage.from(SPEAKING_BUCKET).list(folder, { limit: 100 });
    if (error || !data?.length) return out;
    const paths = data.map((f) => `${folder}/${f.name}`);
    const { data: signed } = await supabase.storage.from(SPEAKING_BUCKET).createSignedUrls(paths, 3600);
    for (const s of signed ?? []) {
      const n = Number(String(s.path ?? "").split("/").pop()?.split(".")[0]);
      if (s.signedUrl && n) out.set(n, s.signedUrl);
    }
  } catch {
    /* no bucket yet (before update 021) or no recordings */
  }
  return out;
}
