"use server";

import { emailAccount, twoAccounts } from "@/lib/student-accounts";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createAdminClient, createClient } from "@/lib/supabase/server";
import { loginToEmail } from "@/lib/auth";
import { belongs, classSchool, type School } from "@/lib/school";
import { cleanEmail, MIGRATION_HINT, missingColumn } from "@/lib/contact-email";
import { OTHER_CLASS, readCourseChoice } from "@/lib/class-course";
import { canManage, classRole } from "@/lib/class-access";

/** Every teacher action starts here: signed in, teacher or admin, approved. */
async function teacherCtx() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("You are not signed in.");
  const { data: profile } = await supabase.from("profiles").select("role, status").eq("id", user.id).single();
  if (!profile || !["teacher", "admin"].includes(profile.role) || profile.status !== "active") {
    throw new Error("Only approved teachers can do this.");
  }
  return { supabase, userId: user.id, isAdmin: profile.role === "admin" };
}
async function teacherClient() {
  return (await teacherCtx()).supabase;
}

/** True only if this student is in a class the caller manages (main teacher, full-rights teacher or admin). */
async function ownsStudent(supabase: Awaited<ReturnType<typeof createClient>>, classId: string, studentId: string) {
  if (!canManage(await classRole(supabase, classId))) return false;
  const { data } = await supabase
    .from("class_members")
    .select("student_id, profiles(role)")
    .eq("class_id", classId)
    .eq("student_id", studentId)
    .maybeSingle();
  const role = (data?.profiles as unknown as { role: string } | null)?.role;
  return !!data && role === "student";
}

const LEVELS_ALL = ["A1", "A2", "B1", "B2", "C1", "C2"];
const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// ---------- Classes ----------

/** True when this teacher made a class with the same name in the last 10 minutes (a double submit). */
async function sameClassJustMade(supabase: Awaited<ReturnType<typeof teacherCtx>>["supabase"], teacherId: string, name: string) {
  const since = new Date(Date.now() - 10 * 60_000).toISOString();
  const { data } = await supabase.from("classes").select("id").eq("teacher_id", teacherId).eq("name", name).gte("created_at", since).limit(1);
  return !!data?.length;
}

export async function createClass(formData: FormData) {
  const { supabase, userId, isAdmin } = await teacherCtx();
  const name = str(formData, "name");
  if (!name) return;
  if (!isAdmin) {
    // The admin can switch this off for a teacher (Teachers page); the database checks it too.
    const { data: me } = await supabase.from("profiles").select("can_create_classes").eq("id", userId).maybeSingle();
    if (me && me.can_create_classes === false) return;
  }
  // Every class picks its course (Vu, 17 Dec 2026). The admin sets it at once; a teacher's pick waits for the
  // admin to confirm it (update 029), because the course decides what students open and pay.
  const pick = readCourseChoice(formData, LEVELS_ALL);
  // A second press of Create (or the same form sent twice) must not make a second class.
  if (await sameClassJustMade(supabase, userId, name)) return;
  const base = { teacher_id: userId, name, level: pick.level, description: str(formData, "description") };
  // "Other class" opens no paid course, so it needs no confirming (course_request NONE).
  const row: Record<string, string> = isAdmin && pick.course ? { ...base, course: pick.course } : { ...base, course_request: pick.course ?? OTHER_CLASS };
  const { error } = await supabase.from("classes").insert(row);
  // Before update 029 the request column is missing: create the class without it.
  if (error && /course_request/.test(error.message)) await supabase.from("classes").insert(base);
  revalidatePath("/teacher");
  revalidatePath("/admin/classes");
}

export async function deleteClass(classId: string) {
  const supabase = await teacherClient();
  await supabase.from("classes").delete().eq("id", classId);
  revalidatePath("/teacher");
  redirect("/teacher");
}

// ---------- Students ----------

type NewStudent = { full_name: string; username: string; password: string };

async function createOrFindStudent(s: NewStudent, school: School): Promise<{ id?: string; error?: string }> {
  const admin = createAdminClient();
  const username = s.username.toLowerCase();
  if (!/^[a-z0-9._-]{3,30}$/.test(username)) {
    return { error: `Username "${s.username}" can only use lowercase letters, numbers, dots, dashes and underscores (3–30 characters).` };
  }
  const { data: existing } = await admin.from("profiles").select("*").eq("username", username).maybeSingle();
  if (existing) {
    if (existing.role !== "student") return { error: `"${username}" is not a student account.` };
    if (!belongs(existing, school)) return { error: `The username "${username}" is already taken. Please choose another one.` };
    return { id: existing.id };
  }
  if (s.password.length < 6) return { error: `The password for ${username} needs at least 6 characters.` };
  const { data, error } = await admin.auth.admin.createUser({
    email: loginToEmail(username),
    password: s.password,
    email_confirm: true,
    user_metadata: { full_name: s.full_name, username, role: "student", school },
  });
  if (error || !data.user) return { error: `Could not create ${username}: ${error?.message ?? "unknown error"}` };
  // New sign-ups start as "pending"; a student made by their teacher is approved straight away.
  await admin.from("profiles").update({ status: "active" }).eq("id", data.user.id).eq("role", "student");
  return { id: data.user.id };
}

/** New students belong to the school of the class they are made in. */
async function schoolOfClass(supabase: Awaited<ReturnType<typeof createClient>>, classId: string): Promise<School> {
  const { data } = await supabase.from("classes").select("*").eq("id", classId).maybeSingle();
  return classSchool((data ?? {}) as { course?: string | null; course_request?: string | null });
}

async function assertOwnsClass(supabase: Awaited<ReturnType<typeof createClient>>, classId: string) {
  if (!canManage(await classRole(supabase, classId))) throw new Error("You do not manage this class.");
}

/**
 * Save a student's email for tasks (service role, after the caller's check). With onlyIfEmpty an
 * address the student (or another teacher) already saved is kept. Returns a short note, or an error.
 */
async function writeStudentEmail(studentId: string, email: string, onlyIfEmpty: boolean): Promise<{ note?: string; error?: string }> {
  const admin = createAdminClient();
  if (onlyIfEmpty) {
    const { data, error } = await admin.from("profiles").select("contact_email").eq("id", studentId).maybeSingle();
    if (error) return { error: missingColumn(error.message) ? MIGRATION_HINT : error.message };
    if ((data as { contact_email: string | null } | null)?.contact_email) return { note: "They already had an email for tasks, so it was kept." };
  }
  const { error } = await admin.from("profiles").update({ contact_email: email }).eq("id", studentId).eq("role", "student");
  if (error) return { error: missingColumn(error.message) && !/check/i.test(error.message) ? MIGRATION_HINT : `Could not save the email: ${error.message}` };
  return {};
}

export async function addStudent(classId: string, _prev: unknown, formData: FormData) {
  const supabase = await teacherClient();
  await assertOwnsClass(supabase, classId);
  const mail = cleanEmail(formData.get("contact_email"));
  if (mail.error !== undefined) return { error: `${mail.error} The student was not added yet.` };
  if (mail.email) {
    const other = await emailAccount(mail.email, str(formData, "username"));
    if (other) return { error: `${twoAccounts(other.full_name, mail.email)} Nobody was added yet.` };
  }
  const res = await createOrFindStudent({
    full_name: str(formData, "full_name"),
    username: str(formData, "username"),
    password: str(formData, "password"),
  }, await schoolOfClass(supabase, classId));
  if (res.error || !res.id) return { error: res.error };
  await supabase.from("class_members").upsert({ class_id: classId, student_id: res.id });
  revalidatePath(`/teacher/classes/${classId}`);
  if (!mail.email) return { ok: "Student added. Add their email under Manage when you have it, so they get task emails." };
  const w = await writeStudentEmail(res.id, mail.email, true);
  if (w.error) return { ok: "Student added.", error: w.error };
  return { ok: w.note ? `Student added. ${w.note}` : `Student added. Task emails will go to ${mail.email}.` };
}

/**
 * Set or fix the email for tasks of a student. A teacher may do it only for a student in one of
 * their own classes; the admin for any student. Clearing the box removes the saved address.
 */
export async function setStudentEmail(studentId: string, _prev: unknown, formData: FormData): Promise<{ ok?: string; error?: string; value?: string }> {
  const { supabase, userId, isAdmin } = await teacherCtx();
  const value = String(formData.get("contact_email") ?? "").trim();
  if (!UUID.test(studentId)) return { error: "Student not found.", value };
  if (!isAdmin) {
    // A teacher can read only the profiles of students in classes they teach (Row Level Security).
    const { data: mine } = await supabase.from("profiles").select("id").eq("id", studentId).eq("role", "student").neq("id", userId).maybeSingle();
    if (!mine) return { error: "You can only change the email of students in your own classes.", value };
  }
  const admin = createAdminClient();
  const { data: st } = await admin.from("profiles").select("role").eq("id", studentId).maybeSingle();
  if (st?.role !== "student") return { error: "This account is not a student.", value };
  const mail = cleanEmail(value);
  if (mail.error !== undefined) return { error: mail.error, value };
  const { error } = await admin.from("profiles").update({ contact_email: mail.email }).eq("id", studentId).eq("role", "student");
  if (error) return { error: missingColumn(error.message) && !/check/i.test(error.message) ? MIGRATION_HINT : `Could not save: ${error.message}`, value };
  revalidatePath("/teacher", "layout");
  if (isAdmin) revalidatePath("/admin", "layout");
  return mail.email ? { ok: `Saved. Task emails will go to ${mail.email}.`, value: mail.email } : { ok: "Removed. Emails go to their sign-in email if they have a real one.", value: "" };
}

/** "Pick from your students": add existing, active student accounts (ticked in the picker) to this class. */
export async function addExistingStudents(classId: string, _prev: unknown, formData: FormData) {
  const supabase = await teacherClient();
  if (!canManage(await classRole(supabase, classId))) return { error: "You do not manage this class." };
  const school = await schoolOfClass(supabase, classId);
  const ids = [...new Set(formData.getAll("student_id").map((v) => String(v).trim()).filter(Boolean))];
  if (!ids.length) return { error: "Tick at least one student first." };
  if (ids.length > 500) return { error: "Please add at most 500 students at a time." };
  if (ids.some((x) => !UUID.test(x))) return { error: "Some of the chosen accounts were not found. Nothing was added." };

  // Checked with the service role (teachers cannot read profiles outside their classes), after the class check above.
  // In batches of 100 so the request address stays short.
  const admin = createAdminClient();
  const batches = Array.from({ length: Math.ceil(ids.length / 100) }, (_, i) => ids.slice(i * 100, i * 100 + 100));
  const people = (await Promise.all(batches.map((b) => admin.from("profiles").select("*").in("id", b)))).flatMap((r) => r.data ?? []);
  const ok = new Set(people.filter((p) => p.role === "student" && p.status === "active" && belongs(p, school)).map((p) => p.id as string));
  const bad = ids.filter((x) => !ok.has(x)).length;
  if (bad) return { error: `${bad} of the chosen accounts ${bad === 1 ? "is" : "are"} not an active student account. Nothing was added. Reload the page and try again.` };

  const { data: already } = await supabase.from("class_members").select("student_id").eq("class_id", classId);
  const have = new Set((already ?? []).map((m) => m.student_id as string));
  const fresh = ids.filter((x) => !have.has(x));
  if (fresh.length) {
    const { error } = await supabase.from("class_members").upsert(fresh.map((student_id) => ({ class_id: classId, student_id })));
    if (error) return { error: `Could not add the students: ${error.message}` };
  }
  revalidatePath(`/teacher/classes/${classId}`);
  revalidatePath(`/teacher/classes/${classId}/dashboard`);
  const skipped = ids.length - fresh.length;
  return { ok: `Added ${fresh.length} student${fresh.length === 1 ? "" : "s"} to this class.${skipped ? ` ${skipped} ${skipped === 1 ? "was" : "were"} already in it.` : ""}` };
}

/** CSV lines: Full name,username,password[,email] (the email for tasks is optional). */
export async function importStudents(classId: string, _prev: unknown, formData: FormData) {
  const supabase = await teacherClient();
  await assertOwnsClass(supabase, classId);
  const school = await schoolOfClass(supabase, classId);
  const lines = str(formData, "csv")
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  const errors: string[] = [];
  let added = 0;
  let withEmail = 0;
  for (const line of lines) {
    const [full_name = "", username = "", password = "", email = ""] = line.split(",").map((x) => x.trim());
    if (username.toLowerCase() === "username") continue; // header row
    const mail = cleanEmail(email);
    if (mail.error !== undefined) {
      errors.push(`${username || line}: ${mail.error} This line was skipped.`);
      continue;
    }
    const other = mail.email ? await emailAccount(mail.email, username) : null;
    if (other) {
      errors.push(`${username}: ${twoAccounts(other.full_name, mail.email!)} This line was skipped.`);
      continue;
    }
    const res = await createOrFindStudent({ full_name, username, password }, school);
    if (res.error || !res.id) {
      errors.push(res.error ?? line);
      continue;
    }
    await supabase.from("class_members").upsert({ class_id: classId, student_id: res.id });
    added++;
    if (mail.email) {
      const w = await writeStudentEmail(res.id, mail.email, true);
      if (w.error) errors.push(`${username}: ${w.error}`);
      else if (!w.note) withEmail++;
    }
  }
  revalidatePath(`/teacher/classes/${classId}`);
  const emails = withEmail ? ` ${withEmail} with an email for tasks.` : "";
  return { ok: `Added ${added} student${added === 1 ? "" : "s"}.${emails}`, error: errors.length ? errors.join(" ") : undefined };
}

export async function updateStudentName(classId: string, studentId: string, formData: FormData) {
  const supabase = await teacherClient();
  if (!(await ownsStudent(supabase, classId, studentId))) return;
  await supabase.from("profiles").update({ full_name: str(formData, "full_name") }).eq("id", studentId);
  revalidatePath(`/teacher/classes/${classId}`);
}

export async function resetPassword(classId: string, studentId: string, formData: FormData) {
  const supabase = await teacherClient();
  if (!(await ownsStudent(supabase, classId, studentId))) return;
  const password = str(formData, "password");
  if (password.length < 6) return;
  const admin = createAdminClient();
  await admin.auth.admin.updateUserById(studentId, { password });
  revalidatePath(`/teacher/classes/${classId}`);
}

export async function removeFromClass(classId: string, studentId: string) {
  const supabase = await teacherClient();
  await supabase.from("class_members").delete().eq("class_id", classId).eq("student_id", studentId);
  revalidatePath(`/teacher/classes/${classId}`);
}

/** Deletes the account and all its submissions. Cannot be undone. */
export async function deleteStudent(classId: string, studentId: string) {
  const supabase = await teacherClient();
  if (!(await ownsStudent(supabase, classId, studentId))) return;
  const admin = createAdminClient();
  await admin.auth.admin.deleteUser(studentId);
  revalidatePath(`/teacher/classes/${classId}`);
}

// ---------- Materials ----------

export async function addLinkMaterial(classId: string, formData: FormData) {
  const supabase = await teacherClient();
  const url = str(formData, "url");
  const title = str(formData, "title");
  if (!url || !title) return;
  const kind = /youtube\.com|youtu\.be/.test(url) ? "video" : "link";
  await supabase.from("materials").insert({ class_id: classId, title, kind, url });
  revalidatePath(`/teacher/classes/${classId}`);
}

/** Called after the browser has uploaded the file to storage. */
export async function recordFileMaterial(classId: string, title: string, storagePath: string) {
  const supabase = await teacherClient();
  await supabase.from("materials").insert({ class_id: classId, title, kind: "file", storage_path: storagePath });
  revalidatePath(`/teacher/classes/${classId}`);
}

export async function deleteMaterial(classId: string, materialId: string) {
  const supabase = await teacherClient();
  const { data } = await supabase.from("materials").select("storage_path").eq("id", materialId).single();
  if (data?.storage_path) await supabase.storage.from("materials").remove([data.storage_path]);
  await supabase.from("materials").delete().eq("id", materialId);
  revalidatePath(`/teacher/classes/${classId}`);
}

// ---------- Assignments and grading ----------

export async function createAssignment(classId: string, formData: FormData) {
  const supabase = await teacherClient();
  const title = str(formData, "title");
  if (!title) return;
  const due = str(formData, "due_at");
  await supabase.from("assignments").insert({
    class_id: classId,
    title,
    instructions: str(formData, "instructions"),
    skill: str(formData, "skill") || "writing",
    max_score: Number(str(formData, "max_score") || 10),
    due_at: due ? new Date(`${due}:00+07:00`).toISOString() : null,
  });
  revalidatePath(`/teacher/classes/${classId}`);
}

export async function deleteAssignment(classId: string, assignmentId: string) {
  const supabase = await teacherClient();
  await supabase.from("assignments").delete().eq("id", assignmentId);
  revalidatePath(`/teacher/classes/${classId}`);
  redirect(`/teacher/classes/${classId}`);
}

export async function gradeSubmission(assignmentId: string, submissionId: string, formData: FormData) {
  const supabase = await teacherClient();
  const scoreRaw = str(formData, "score");
  await supabase
    .from("submissions")
    .update({
      score: scoreRaw === "" ? null : Number(scoreRaw),
      feedback: str(formData, "feedback"),
      graded_at: new Date().toISOString(),
    })
    .eq("id", submissionId);
  if (formData.get("email") === "on") {
    const { emailFeedback } = await import("./class-work-actions");
    const r = await emailFeedback(submissionId);
    if (r?.error) console.error("Feedback email:", r.error);
  }
  revalidatePath(`/teacher/assignments/${assignmentId}`);
}
