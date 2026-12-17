/**
 * Teacher CVs (optional, sent with a teacher application).
 * Stored in the PRIVATE bucket "teacher-cvs" as <user_id>/cv.<ext> (migration 025). Only the server
 * (service role) reads or writes it: no browser ever gets a public link. The admin opens a CV through
 * /admin/people/<id>/cv after an admin check.
 */
import { createAdminClient } from "@/lib/supabase/server";

export const CV_BUCKET = "teacher-cvs";
export const CV_MAX_BYTES = 5 * 1024 * 1024;
export const CV_ACCEPT = ".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document";

const TYPES = {
  pdf: "application/pdf",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
} as const;
export type CvExt = keyof typeof TYPES;

export type CheckedCv = { ext: CvExt; type: string; bytes: Uint8Array };

/** A real file was chosen (an empty file input still sends an empty File). */
export function hasCv(v: FormDataEntryValue | null): v is File {
  return typeof v === "object" && v !== null && "size" in v && v.size > 0;
}

const starts = (b: Uint8Array, sig: number[]) => sig.every((x, i) => b[i] === x);

/** Checks the size, the file name and the file's own first bytes (so a renamed program is refused). */
export async function checkCv(file: File): Promise<CheckedCv | { error: string }> {
  if (file.size > CV_MAX_BYTES) return { error: "Your CV is larger than 5 MB. Please send a smaller PDF or Word file." };
  const ext = (file.name.split(".").pop() ?? "").toLowerCase();
  if (!(ext in TYPES)) return { error: "Please send your CV as a PDF or Word file (.pdf, .doc or .docx)." };
  const bytes = new Uint8Array(await file.arrayBuffer());
  const ok =
    ext === "pdf"
      ? starts(bytes, [0x25, 0x50, 0x44, 0x46, 0x2d]) // %PDF-
      : ext === "docx"
        ? starts(bytes, [0x50, 0x4b, 0x03, 0x04]) && new TextDecoder("latin1").decode(bytes).includes("word/")
        : starts(bytes, [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]); // old Word
  if (!ok) return { error: "This file doesn't look like a real PDF or Word document. Please save your CV again as PDF and try once more." };
  return { ext: ext as CvExt, type: TYPES[ext as CvExt], bytes };
}

/** Saves (or replaces) the CV. Returns false if storage refused it. */
export async function saveCv(userId: string, cv: CheckedCv): Promise<boolean> {
  const store = createAdminClient().storage.from(CV_BUCKET);
  const others = (Object.keys(TYPES) as CvExt[]).filter((e) => e !== cv.ext).map((e) => `${userId}/cv.${e}`);
  await store.remove(others);
  const { error } = await store.upload(`${userId}/cv.${cv.ext}`, cv.bytes, { contentType: cv.type, upsert: true });
  if (error) console.error("CV upload failed:", error.message);
  return !error;
}

export type CvInfo = { path: string; ext: CvExt; size: number; at: string | null };

/** The applicant's CV, if they sent one. */
export async function findCv(userId: string): Promise<CvInfo | null> {
  const store = createAdminClient().storage.from(CV_BUCKET) as unknown as {
    list?: (p: string) => Promise<{ data: { name: string; metadata?: { size?: number } | null; updated_at?: string | null }[] | null }>;
  };
  if (!store.list) return null;
  const { data } = await store.list(userId);
  const f = (data ?? []).find((x) => /^cv\.(pdf|docx?)$/.test(x.name));
  if (!f) return null;
  const ext = f.name.split(".").pop() as CvExt;
  return { path: `${userId}/${f.name}`, ext, size: Number(f.metadata?.size ?? 0), at: f.updated_at ?? null };
}

/** Which of these people sent a CV (for the admin's waiting-teachers list). */
export async function cvOwners(ids: string[]): Promise<Set<string>> {
  const found = await Promise.all(ids.map(async (id) => ((await findCv(id)) ? id : null)));
  return new Set(found.filter((x): x is string => !!x));
}

export function cvType(ext: CvExt) {
  return TYPES[ext];
}
