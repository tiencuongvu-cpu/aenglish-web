"use server";

/** Online classes: the class meeting link, lesson notes and lesson files (Vu, 17 Dec 2026). */
import { revalidatePath } from "next/cache";
import { classRole, canManage } from "@/lib/class-access";
import { lessonFor } from "@/lib/class-lesson";
import { meetLink } from "@/lib/online-class";
import { allowForm, HOUR } from "@/lib/ops/rate-limit";
import { createAdminClient, createClient } from "@/lib/supabase/server";

type Result = { ok?: string; error?: string; at?: string };

async function me() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return { supabase, user };
}

/** The class's own Google Meet / Zoom / Teams / Jitsi link (empty removes it). */
export async function saveClassRoom(
  classId: string,
  url: string,
): Promise<Result> {
  const { supabase, user } = await me();
  if (!user) return { error: "Please sign in again." };
  const role = await classRole(supabase, classId);
  if (!role || !canManage(role))
    return { error: "Only this class's teachers can set its meeting link." };
  const raw = url.trim();
  if (!raw) {
    const { error } = await supabase
      .from("class_rooms")
      .delete()
      .eq("class_id", classId);
    if (error) return { error: error.message };
    revalidatePath(`/teacher/classes/${classId}/schedule`);
    return { ok: "Meeting link removed." };
  }
  const link = meetLink(raw);
  if (!link)
    return {
      error:
        "Paste a Google Meet, Zoom, Microsoft Teams or Jitsi link that starts with https://",
    };
  const { error } = await supabase
    .from("class_rooms")
    .upsert(
      {
        class_id: classId,
        meet_url: link,
        updated_by: user.id,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "class_id" },
    );
  if (error)
    return {
      error: error.message.includes("class_rooms")
        ? "Online classes are not switched on yet (database update 026)."
        : error.message,
    };
  revalidatePath(`/teacher/classes/${classId}/schedule`);
  return {
    ok: "Meeting link saved. Every lesson of this class now has a Join button.",
  };
}

/** Save a lesson note. A teacher's note can be shared with the class; a student's note is always private. */
export async function saveLessonNote(
  sessionId: string,
  body: string,
  shared?: boolean,
): Promise<Result> {
  const { supabase, user } = await me();
  if (!user) return { error: "Please sign in again." };
  if (body.length > 20000)
    return {
      error: "This note is longer than 20,000 characters. Please split it.",
    };
  const access = await lessonFor(supabase, user.id, sessionId);
  if (!access) return { error: "This lesson is not in one of your classes." };
  const teacher = !!access.classRole;
  const at = new Date().toISOString();
  const { error } = await supabase
    .from("lesson_notes")
    .upsert(
      {
        session_id: sessionId,
        author_id: user.id,
        class_id: access.lesson.class_id,
        body,
        shared: teacher ? !!shared : false,
        updated_at: at,
      },
      { onConflict: "session_id,author_id" },
    );
  if (error)
    return {
      error: error.message.includes("lesson_notes")
        ? "Lesson notes are not switched on yet (database update 026)."
        : error.message,
    };
  if (teacher && shared !== undefined) revalidatePath(`/lesson/${sessionId}`);
  return { ok: "Saved", at };
}

// ---------- Lesson files ----------
const KINDS: Record<
  string,
  { mime: string; ok: (b: Uint8Array, text: string) => boolean }
> = {
  pdf: {
    mime: "application/pdf",
    ok: (b) => sig(b, [0x25, 0x50, 0x44, 0x46, 0x2d]),
  },
  doc: { mime: "application/msword", ok: (b) => sig(b, OLE) },
  docx: {
    mime: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ok: (b, t) => sig(b, ZIP) && t.includes("word/"),
  },
  ppt: { mime: "application/vnd.ms-powerpoint", ok: (b) => sig(b, OLE) },
  pptx: {
    mime: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    ok: (b, t) => sig(b, ZIP) && t.includes("ppt/"),
  },
  png: {
    mime: "image/png",
    ok: (b) => sig(b, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  },
  jpg: { mime: "image/jpeg", ok: (b) => sig(b, [0xff, 0xd8, 0xff]) },
  jpeg: { mime: "image/jpeg", ok: (b) => sig(b, [0xff, 0xd8, 0xff]) },
  webp: {
    mime: "image/webp",
    ok: (b, t) => t.startsWith("RIFF") && t.slice(8, 12) === "WEBP",
  },
};
const OLE = [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1];
const ZIP = [0x50, 0x4b, 0x03, 0x04];
function sig(b: Uint8Array, s: number[]) {
  return s.every((x, i) => b[i] === x);
}

/** After the browser uploads a file, check it really is what its name says, then list it on the lesson. */
export async function addLessonFile(
  sessionId: string,
  path: string,
  name: string,
): Promise<Result> {
  const { supabase, user } = await me();
  if (!user) return { error: "Please sign in again." };
  const access = await lessonFor(supabase, user.id, sessionId);
  const admin = createAdminClient();
  const drop = async (error: string) => {
    await admin.storage.from("lesson-files").remove([path]);
    return { error };
  };
  if (!access?.classRole)
    return drop("Only this class's teachers can add files to a lesson.");
  if (
    !path.startsWith(`${access.lesson.class_id}/${sessionId}/`) ||
    path.includes("..")
  )
    return drop("That file is in the wrong place.");
  if (!(await allowForm("lesson-file", 60, HOUR)))
    return drop("Too many uploads in the last hour. Please try again later.");
  const ext = (name.split(".").pop() ?? "").toLowerCase();
  const kind = KINDS[ext];
  if (!kind)
    return drop(
      "Please use PDF, Word, PowerPoint or a picture (PNG, JPG, WEBP).",
    );
  const { data: blob, error: dl } = await admin.storage
    .from("lesson-files")
    .download(path);
  if (dl || !blob)
    return { error: "We couldn't find the uploaded file. Please try again." };
  const bytes = new Uint8Array(await blob.arrayBuffer());
  if (!kind.ok(bytes, new TextDecoder("latin1").decode(bytes)))
    return drop(
      "This file doesn't look like a real PDF, Word, PowerPoint or picture file. Please save it again and retry.",
    );
  const { error } = await admin.from("session_files").insert({
    session_id: sessionId,
    class_id: access.lesson.class_id,
    path,
    name: name.slice(0, 200),
    mime: kind.mime,
    size: bytes.length,
    uploaded_by: user.id,
  });
  if (error) return drop(error.message);
  revalidatePath(`/lesson/${sessionId}`);
  return { ok: "File added to the lesson." };
}

export async function removeLessonFile(
  sessionId: string,
  fileId: string,
): Promise<Result> {
  const { supabase, user } = await me();
  if (!user) return { error: "Please sign in again." };
  const access = await lessonFor(supabase, user.id, sessionId);
  if (!access?.classRole)
    return { error: "Only this class's teachers can remove lesson files." };
  const admin = createAdminClient();
  const { data: f } = await admin
    .from("session_files")
    .select("id, path")
    .eq("id", fileId)
    .eq("session_id", sessionId)
    .maybeSingle();
  if (!f) return { error: "That file is already gone." };
  await admin.storage.from("lesson-files").remove([f.path as string]);
  await admin.from("session_files").delete().eq("id", fileId);
  revalidatePath(`/lesson/${sessionId}`);
  return { ok: "File removed." };
}
