"use server";

import { makeTags, readTags } from "@/lib/tips/taxonomy";
import { createHash } from "node:crypto";
import { revalidatePath, revalidateTag } from "next/cache";
import { PIG_TAG, POSTS_TAG, SETTINGS_TAG } from "@/lib/content/cache";
import { redirect } from "next/navigation";
import { contactEmailFor } from "@/lib/contact-email";
import { DEFAULT_SETTINGS, SETTING_KEYS, type Settings } from "@/lib/content/settings";
import { adsatDecision } from "@/lib/andsat/mail";
import { isAdsat } from "@/lib/andsat/site";
import { notifyStudentDecision, notifyTeacherDecision } from "@/lib/mail";
import { NEW_PEN } from "@/lib/pig/engine";
import { slugify } from "@/lib/posts";
import { fmtVnShort, publishFields } from "@/lib/schedule";
import { createAdminClient, createClient } from "@/lib/supabase/server";

/** Every admin action starts here: signed in and the admin. */
async function adminCtx() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("You are not signed in.");
  const { data: p } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  if (p?.role !== "admin") throw new Error("Only the admin can do this.");
  return { supabase, userId: user.id };
}
async function adminClient() {
  return (await adminCtx()).supabase;
}

const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
type Result = { ok?: string; error?: string } | undefined;

function refreshSite() {
  revalidateTag(POSTS_TAG);
  revalidateTag(SETTINGS_TAG);
  revalidateTag(PIG_TAG);
  revalidatePath("/", "layout");
}

// ---------------------------------------------------------------- teachers & people

export async function setTeacherStatus(teacherId: string, status: "active" | "rejected" | "pending") {
  const supabase = await adminClient();
  const { data: before } = await supabase.from("profiles").select("full_name, status").eq("id", teacherId).eq("role", "teacher").maybeSingle();
  await supabase.from("profiles").update({ status }).eq("id", teacherId).eq("role", "teacher");
  // Tell an applicant the decision (only when it changes from waiting, so re-pressing sends nothing).
  if (before && before.status === "pending" && status !== "pending") {
    const who = { full_name: String(before.full_name ?? ""), email: await emailOf(teacherId) }, ok = status === "active";
    await ((await isAdsat()) ? adsatDecision(who, "teacher", ok) : notifyTeacherDecision(who, ok));
  }
  revalidatePath("/admin", "layout");
}

/** Where an account's emails go: the saved email for tasks and messages, else a real sign-in email. */
async function emailOf(id: string) {
  return (await contactEmailFor(id)) ?? "";
}

/**
 * Approve a student who signed up on /join. The form sends class_id: a class id, or "free"
 * for a free learner (no class: lessons, practice and games only).
 */
export async function approveStudent(studentId: string, formData: FormData) {
  const supabase = await adminClient();
  const classId = str(formData, "class_id") || "free";
  const { data: p } = await supabase.from("profiles").select("full_name, role").eq("id", studentId).maybeSingle();
  if (!p || p.role !== "student") throw new Error("This account is not a student.");
  let className: string | undefined;
  if (classId !== "free") {
    const { data: c } = await supabase.from("classes").select("id, name").eq("id", classId).maybeSingle();
    if (!c) throw new Error("That class doesn't exist any more.");
    const { error } = await supabase.from("class_members").upsert({ class_id: c.id, student_id: studentId });
    if (error) throw new Error(error.message);
    className = c.name;
  }
  const { error } = await supabase.from("profiles").update({ status: "active" }).eq("id", studentId).eq("role", "student");
  if (error) throw new Error(error.message);
  const who = { full_name: p.full_name as string, email: await emailOf(studentId) };
  await ((await isAdsat()) ? adsatDecision(who, "student", true, className) : notifyStudentDecision(who, true, className));
  revalidatePath("/admin", "layout");
}

export async function rejectStudent(studentId: string) {
  const supabase = await adminClient();
  const { data: p } = await supabase.from("profiles").select("full_name, role, status").eq("id", studentId).maybeSingle();
  if (!p || p.role !== "student") throw new Error("This account is not a student.");
  await supabase.from("profiles").update({ status: "rejected" }).eq("id", studentId).eq("role", "student");
  if (p.status === "pending") {
    const who = { full_name: p.full_name as string, email: await emailOf(studentId) };
    await ((await isAdsat()) ? adsatDecision(who, "student", false) : notifyStudentDecision(who, false));
  }
  revalidatePath("/admin", "layout");
}

export async function updatePerson(personId: string, _prev: Result, formData: FormData): Promise<Result> {
  const { supabase, userId } = await adminCtx();
  const full_name = str(formData, "full_name");
  const role = str(formData, "role");
  const status = str(formData, "status");
  if (!full_name) return { error: "Please enter a name." };
  if (!["student", "teacher", "admin"].includes(role) || !["active", "pending", "rejected"].includes(status)) return { error: "Unknown role or status." };
  if (personId === userId && (role !== "admin" || status !== "active")) return { error: "You can't remove your own admin access." };
  const { error } = await supabase.from("profiles").update({ full_name, role, status, bio: str(formData, "bio") }).eq("id", personId);
  if (error) return { error: error.message };
  revalidatePath("/admin", "layout");
  return { ok: "Saved." };
}

export async function resetPassword(personId: string, _prev: Result, formData: FormData): Promise<Result> {
  await adminCtx();
  const password = str(formData, "password");
  if (password.length < 8) return { error: "The new password needs at least 8 characters." };
  const { error } = await createAdminClient().auth.admin.updateUserById(personId, { password });
  if (error) return { error: error.message };
  return { ok: "Password changed. Tell the person their new password." };
}

export async function deleteAccount(personId: string) {
  const { userId } = await adminCtx();
  if (personId === userId) throw new Error("You can't delete your own account.");
  await createAdminClient().auth.admin.deleteUser(personId);
  revalidatePath("/admin", "layout");
  redirect("/admin/people");
}

// ---------------------------------------------------------------- posts

export async function setPublished(postId: string, published: boolean) {
  const supabase = await adminClient();
  // Unpublishing keeps the date, so the post stays on its day in the content calendar (as a draft).
  await supabase.from("posts").update(published ? { published, published_at: new Date().toISOString() } : { published }).eq("id", postId);
  revalidatePath("/admin", "layout");
  refreshSite();
}

export async function deletePost(postId: string) {
  const supabase = await adminClient();
  await supabase.from("posts").delete().eq("id", postId);
  revalidatePath("/admin", "layout");
  refreshSite();
}

/** Create or update any post. id "new" creates one. */
export async function savePostAdmin(id: string, _prev: Result, formData: FormData): Promise<Result> {
  const { supabase, userId } = await adminCtx();
  const title = str(formData, "title");
  if (!title) return { error: "The post needs a title." };
  const kind = str(formData, "kind");
  if (!["news", "blog", "shoutout"].includes(kind)) return { error: "Choose a type." };
  let slug = slugify(str(formData, "slug") || title);
  const { data: clash } = await supabase.from("posts").select("id").eq("slug", slug).maybeSingle();
  if (clash && clash.id !== id) slug = `${slug}-${Date.now().toString(36).slice(-4)}`;
  // Draft / Publish now / Schedule (Vietnam date and time); see src/lib/schedule.ts.
  const when = publishFields((k) => str(formData, k));
  if (when.error) return { error: when.error };
  const { published, published_at } = when;
  const row = {
    kind,
    title,
    slug,
    excerpt: str(formData, "excerpt"),
    body: String(formData.get("body") ?? "").replace(/\r\n/g, "\n").trim(),
    level: str(formData, "level") || null,
    // Study tips: skill / question type / course tags (migration 028). Other kinds keep none.
    tags: kind === "blog" ? makeTags(readTags(str(formData, "tags").split(","))) : [],
    published,
    published_at,
  };
  if (id === "new") {
    const { data, error } = await supabase.from("posts").insert({ ...row, author_id: userId }).select("id").single();
    if (error) return { error: `Could not save: ${error.message}` };
    revalidatePath("/admin", "layout");
    refreshSite();
    redirect(`/admin/posts/${(data as { id: string }).id}?saved=1`);
  }
  const { error } = await supabase.from("posts").update(row).eq("id", id);
  if (error) return { error: `Could not save: ${error.message}` };
  revalidatePath("/admin", "layout");
  refreshSite();
  if (when.mode === "schedule" && published_at) return { ok: `Scheduled: it goes live by itself on ${fmtVnShort(published_at)} (Vietnam time).` };
  return { ok: published ? "Saved and live on the website." : "Saved as a draft (not on the website yet)." };
}

// ---------------------------------------------------------------- classes

export async function updateClass(classId: string, _prev: Result, formData: FormData): Promise<Result> {
  const supabase = await adminClient();
  const name = str(formData, "name");
  if (!name) return { error: "The class needs a name." };
  const teacher_id = str(formData, "teacher_id");
  const { error } = await supabase
    .from("classes")
    .update({ name, level: str(formData, "level") || "B1", description: str(formData, "description"), ...(teacher_id ? { teacher_id } : {}) })
    .eq("id", classId);
  if (error) return { error: error.message };
  // The new main teacher no longer needs a co-teacher row on the same class.
  if (teacher_id) await supabase.from("class_teachers").delete().eq("class_id", classId).eq("teacher_id", teacher_id);
  revalidatePath("/admin", "layout");
  revalidatePath("/teacher", "layout");
  return { ok: "Saved." };
}

const COURSE_LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2", "I5", "I7", "I8", "G9", "S15", "S16"];

/** Which course a class studies (update 021). Its students then open that course and no other paid course. */
export async function setClassCourse(classId: string, formData: FormData) {
  const supabase = await adminClient();
  const v = String(formData.get("course") ?? "").toUpperCase();
  const course = COURSE_LEVELS.includes(v) ? v : null;
  // Saving the course also answers a teacher's pick (update 029); no course = "Other class" (course_request NONE).
  let { error } = await supabase.from("classes").update({ course, course_request: course ? null : "NONE" }).eq("id", classId);
  if (error && /course_request/.test(error.message)) ({ error } = await supabase.from("classes").update({ course }).eq("id", classId));
  if (error) throw new Error(/course/.test(error.message) ? "The site needs database update 021 before a class can have a course." : error.message);
  revalidatePath("/admin/classes");
  revalidatePath(`/teacher/classes/${classId}`);
  revalidatePath("/teacher");
}

export async function deleteClassAdmin(classId: string) {
  const supabase = await adminClient();
  await supabase.from("classes").delete().eq("id", classId);
  revalidatePath("/admin", "layout");
}

// ---------------------------------------------------------------- messages

export async function setMessageHandled(messageId: string, handled: boolean) {
  const supabase = await adminClient();
  await supabase.from("messages").update({ handled }).eq("id", messageId);
  revalidatePath("/admin", "layout");
}

export async function deleteMessage(messageId: string) {
  const supabase = await adminClient();
  await supabase.from("messages").delete().eq("id", messageId);
  revalidatePath("/admin", "layout");
}

// ---------------------------------------------------------------- site text

/** Save one section of site text. The form sends it as JSON in the field "value". */
export async function saveSetting(key: string, _prev: Result, formData: FormData): Promise<Result> {
  const supabase = await adminClient();
  if (!SETTING_KEYS.includes(key as keyof Settings)) return { error: "Unknown section." };
  if (key === "pricing") return { error: "Prices are changed in Admin > Prices and offers." };
  let value: unknown;
  try {
    value = JSON.parse(String(formData.get("value") ?? ""));
  } catch {
    return { error: "Something went wrong reading the form. Please try again." };
  }
  const def = DEFAULT_SETTINGS[key as keyof Settings];
  if (Array.isArray(def) !== Array.isArray(value) || typeof value !== "object" || value === null) return { error: "That doesn't look right. Please try again." };
  const { error } = await supabase.from("site_settings").upsert({ key, value, updated_at: new Date().toISOString() }, { onConflict: "key" });
  if (error) return { error: error.message.includes("site_settings") ? "Run supabase/migrations/003 in Supabase first (see README)." : error.message };
  refreshSite();
  return { ok: "Saved. The website shows the new text now." };
}

export async function resetSetting(key: string) {
  const supabase = await adminClient();
  if (!SETTING_KEYS.includes(key as keyof Settings)) return;
  await supabase.from("site_settings").delete().eq("key", key);
  refreshSite();
  redirect(`/admin/site?reset=${Date.now().toString(36)}#${key}`);
}

// ---------------------------------------------------------------- Pig Talk

export async function setPigHidden(studentId: string, hidden: boolean) {
  const supabase = await adminClient();
  await supabase.from("pig_pens").update({ hidden }).eq("student_id", studentId);
  revalidateTag(PIG_TAG);
  revalidatePath("/admin/game");
  revalidatePath("/hall-of-fame");
  revalidatePath("/");
}

export async function resetPig(studentId: string) {
  const supabase = await adminClient();
  const fresh = NEW_PEN();
  await supabase
    .from("pig_pens")
    .update({ kg: fresh.kg, best_kg: fresh.kg, talks: 0, week_gain: 0, streak: 0, day_answers: 0, last_answer: "" })
    .eq("student_id", studentId);
  revalidateTag(PIG_TAG);
  revalidatePath("/admin/game");
  revalidatePath("/hall-of-fame");
  revalidatePath("/");
}

export async function renamePig(studentId: string, formData: FormData) {
  const supabase = await adminClient();
  const name = str(formData, "pig_name").slice(0, 24);
  if (!name) return;
  await supabase.from("pig_pens").update({ pig_name: name }).eq("student_id", studentId);
  revalidatePath("/admin/game");
  revalidatePath("/hall-of-fame");
}

export async function deletePostAndReturn(postId: string) {
  await deletePost(postId);
  redirect("/admin/posts");
}

// ---------------------------------------------------------------- 2026 lesson archive

const md5 = (text: string) => createHash("md5").update(text).digest("hex");

/**
 * Loads the 2026 lesson archive (content/news-2026) as published posts. New slugs are added;
 * existing lessons get the newest text only if they were not edited on the site (see news-2026-previous.ts).
 */
/** Puts the ready-made Study tips on the site. Tips already there (same slug) are left exactly as they are. */
export async function importStudyTips() {
  const { supabase, userId } = await adminCtx();
  const { STUDY_TIPS } = await import("@/lib/content/tips");
  const now = Date.now();
  const rows = STUDY_TIPS.map((t, i) => ({
    kind: "blog",
    title: t.title,
    slug: t.slug,
    excerpt: t.excerpt,
    body: t.body,
    level: t.level,
    tags: t.tags,
    author_id: userId,
    published: true,
    // One second apart, so the list keeps the planned order (skill, then question type).
    published_at: new Date(now - i * 1000).toISOString(),
  }));
  const { error } = await supabase.from("posts").upsert(rows, { onConflict: "slug", ignoreDuplicates: true });
  if (error) throw new Error(error.message);
  refreshSite();
  revalidatePath("/admin", "layout");
  revalidatePath("/tips");
}

export async function importNewsArchive() {
  const { supabase, userId } = await adminCtx();
  const { NEWS_2026 } = await import("@/lib/content/news-2026");
  const rows = NEWS_2026.map((l) => ({
    kind: "news",
    title: l.title,
    slug: l.slug,
    excerpt: l.excerpt,
    body: l.body,
    level: l.level,
    author_id: userId,
    published: true,
    published_at: `${l.date}T07:00:00+07:00`,
  }));
  const { error } = await supabase.from("posts").upsert(rows, { onConflict: "slug", ignoreDuplicates: true });
  if (error) throw new Error(error.message);

  // Lessons already on the site: replace with the newest version only if nobody has edited them.
  const { PREVIOUS_VERSIONS } = await import("@/lib/content/news-2026-previous");
  const { data: live } = await supabase.from("posts").select("id, slug, body").in("slug", NEWS_2026.map((l) => l.slug));
  for (const row of (live ?? []) as { id: string; slug: string; body: string }[]) {
    const lesson = NEWS_2026.find((l) => l.slug === row.slug);
    if (!lesson || row.body === lesson.body) continue;
    if (!PREVIOUS_VERSIONS[row.slug]?.includes(md5(row.body))) continue;
    const { error: upErr } = await supabase.from("posts").update({ body: lesson.body }).eq("id", row.id);
    if (upErr) throw new Error(upErr.message);
  }
  refreshSite();
  revalidatePath("/admin", "layout");
}
