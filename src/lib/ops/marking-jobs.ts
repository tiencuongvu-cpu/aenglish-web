/**
 * Marking jobs (server only): one answer is marked once, however many times the button is pressed.
 *
 * Vu, 31 Dec 2026: pressing "Submit for marking" gave several attempts for the same essay. Marking takes
 * 20-120 seconds, longer than the hosting proxy or a phone connection may keep one request open, so the
 * page showed an error while the server went on marking, and every new press started another marking.
 *
 * Now the marking runs here, apart from the request. The job's key is made from the member, the question
 * and the answer: the same answer sent again joins the job that is running, or gets its result. The page
 * asks for the result every few seconds, so a dropped connection or a page reload loses nothing.
 * One server process, so a Map is enough; each route also looks in the database for the same answer, which
 * covers a restart.
 */
import { createHash } from "node:crypto";

export type JobResult = { id: string; engine: "ai" | "estimate"; overall: number | null; same?: boolean };
/** An error with a message for the student and the HTTP status to answer with. */
export class JobError extends Error {
  constructor(message: string, readonly status = 400) {
    super(message);
  }
}
type Job = { userId: string; kind: string; result: Promise<JobResult>; done?: JobResult; error?: JobError; endedAt?: number };

const KEEP_MS = 10 * 60_000;
// On globalThis, so every route bundle in the process shares the same list.
const store = globalThis as unknown as { __markingJobs?: Map<string, Job> };
const jobs = (store.__markingJobs ??= new Map<string, Job>());

/** The same text with other spaces or line breaks is the same answer. */
export const sameText = (s: string) => s.replace(/\s+/g, " ").trim();
export const jobKey = (...parts: string[]) => createHash("sha256").update(parts.map(sameText).join("\u0000")).digest("hex").slice(0, 40);

function sweep() {
  const old = Date.now() - KEEP_MS;
  for (const [k, j] of jobs) if (j.endedAt && j.endedAt < old) jobs.delete(k);
}

/**
 * Start this job, or join it when the same one is running or finished in the last few seconds. Later than
 * that the routes look in the database instead, so an attempt the student deleted can be marked afresh.
 */
export function startJob(key: string, userId: string, kind: string, run: () => Promise<JobResult>): Job {
  sweep();
  const there = jobs.get(key);
  if (there && !there.error && (!there.endedAt || Date.now() - there.endedAt < 5000)) return there;
  const job: Job = { userId, kind, result: Promise.resolve().then(run) };
  jobs.set(key, job);
  job.result.then(
    (r) => {
      job.done = r;
      job.endedAt = Date.now();
    },
    (e: unknown) => {
      if (!(e instanceof JobError)) console.error(`Marking job (${kind}):`, (e as Error)?.message);
      job.error = e instanceof JobError ? e : new JobError("Marking stopped unexpectedly. Your answer is still here: please try again.", 500);
      job.endedAt = Date.now();
    },
  );
  return job;
}

/** This member's job, or null. */
export function findJob(key: string, userId: string): Job | null {
  const j = jobs.get(key);
  return j && j.userId === userId ? j : null;
}

/** Markings of this kind still running for a member: they count towards the daily limit. */
export const runningJobs = (userId: string, kind: string) => [...jobs.values()].filter((j) => j.userId === userId && j.kind === kind && !j.endedAt).length;
