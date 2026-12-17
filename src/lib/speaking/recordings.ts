/**
 * Speaking recordings (update 021): after marking, the browser uploads each answer's recording to the private
 * "speaking" bucket at <student id>/<attempt id>/<answer number>.<ext>. Only the student and their teachers can
 * play them (storage policies), and the site deletes them after about six months. Nothing passes through the server.
 */
import { DEMO } from "@/lib/demo/mode";

export const SPEAKING_BUCKET = "speaking";
export const KEEP_DAYS = 183;

const EXT: Record<string, string> = { "audio/webm": "webm", "audio/ogg": "ogg", "audio/mp4": "m4a", "audio/mpeg": "mp3", "audio/wav": "wav" };

/** Upload what was recorded. Never throws: a failed upload must not lose the marked attempt. Returns how many went up. */
export async function uploadRecordings(attemptId: string, urls: (string | null | undefined)[]): Promise<number> {
  if (DEMO || !urls.some(Boolean)) return 0;
  try {
    const { createClient } = await import("@/lib/supabase/client");
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return 0;
    let n = 0;
    await Promise.all(
      urls.map(async (url, i) => {
        if (!url) return;
        const blob = await (await fetch(url)).blob();
        const type = (blob.type || "audio/webm").split(";")[0];
        if (!EXT[type] || blob.size > 10 * 1024 * 1024) return;
        const { error } = await supabase.storage.from(SPEAKING_BUCKET).upload(`${user.id}/${attemptId}/${i + 1}.${EXT[type]}`, blob, { contentType: type, upsert: true });
        if (!error) n++;
      }),
    );
    return n;
  } catch {
    return 0;
  }
}
