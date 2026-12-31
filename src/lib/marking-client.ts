/**
 * Send an answer for marking and wait for the result (browser). The server marks in the background
 * (src/lib/ops/marking-jobs.ts); this asks for the result every few seconds. Sending the same answer
 * twice is safe: it is marked once, so a lost connection is simply tried again.
 */
export type Marked = { id: string; overall?: number | null; engine?: string; same?: boolean };
type Reply = Partial<Marked> & { job?: string; state?: "running" | "unknown"; error?: string };

const POLL_MS = 2500;
const GIVE_UP_MS = 8 * 60_000;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export class MarkingError extends Error {}

async function call(url: string, init?: RequestInit): Promise<{ status: number; data: Reply } | null> {
  try {
    const res = await fetch(url, { cache: "no-store", ...init, signal: AbortSignal.timeout(30_000) });
    return { status: res.status, data: (await res.json()) as Reply };
  } catch {
    return null; // no connection, too slow, or a page from the proxy instead of an answer
  }
}

/** Wait for a job. Null when the server does not know it (it restarted): the answer has to be sent again. */
export async function waitForJob(api: string, job: string): Promise<Marked | null> {
  const end = Date.now() + GIVE_UP_MS;
  let unknown = 0;
  while (Date.now() < end) {
    const r = await call(`${api}?job=${encodeURIComponent(job)}`);
    if (r?.data.id) return r.data as Marked;
    if (r?.data.state === "unknown") {
      if (++unknown >= 2) return null;
    } else if (r?.data.error && r.status < 502) throw new MarkingError(r.data.error);
    await sleep(POLL_MS);
  }
  throw new MarkingError("Marking is taking longer than usual. Your answer is saved here: press the button again in a few minutes and you will get the same marking, not a second one.");
}

export async function sendForMarking(api: string, body: object, onJob?: (job: string) => void): Promise<Marked> {
  const init: RequestInit = { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...body, async: true }) };
  for (let attempt = 0; attempt < 4; attempt++) {
    const r = await call(api, init);
    if (r?.data.id) return r.data as Marked;
    if (r?.data.job) {
      onJob?.(r.data.job);
      const done = await waitForJob(api, r.data.job);
      if (done) return done;
    } else if (r?.data.error) throw new MarkingError(r.data.error);
    await sleep(1500 * (attempt + 1));
  }
  throw new MarkingError("No connection to the site. Your answer is saved on this device: check your internet and press the button again.");
}
