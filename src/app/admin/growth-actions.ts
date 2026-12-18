"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { normChecklist, type Module } from "@/lib/growth/types";

/**
 * Server actions for the Admin "Growth" sections (Research & Scholarship, Marketing): tasks, milestones,
 * deadlines and working files, in the shared tables admin_tasks and admin_files (update 034). Admin only.
 */
type Result = { ok?: string; error?: string } | undefined;

async function admin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  const { data: me } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  return me?.role === "admin" ? { supabase } : null;
}

const MODULES = ["marketing", "research"] as const;
const BASE: Record<Module, string> = { research: "/admin/research", marketing: "/admin/marketing" };

function refresh(module: Module) {
  revalidatePath(BASE[module], "layout");
  revalidatePath("/admin", "layout");
}

function friendly(message: string) {
  return /relation|does not exist|schema cache/i.test(message) ? "Run update 034 in Supabase first (it adds these tables)." : "Could not save. Please try again.";
}

const opt = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .transform((s) => s || null)
    .nullable()
    .optional();

const TaskSchema = z.object({
  id: z.string().uuid().optional().or(z.literal("").transform(() => undefined)),
  module: z.enum(MODULES),
  title: z.string().trim().min(1, "Please give the task a title.").max(200),
  kind: z.enum(["task", "milestone", "deadline"]).default("task"),
  stage: opt(40),
  owner: opt(40),
  due_on: z
    .string()
    .regex(/^(\d{4}-\d\d-\d\d)?$/, "Please pick a date.")
    .transform((s) => s || null)
    .nullable()
    .optional(),
  priority: z.coerce.number().int().min(1).max(3).default(2),
  detail: opt(4000),
  link: z
    .string()
    .trim()
    .max(500)
    .refine((s) => !s || /^https?:\/\//i.test(s), "Links start with https://")
    .transform((s) => s || null)
    .nullable()
    .optional(),
  checklist: z.string().max(6000).optional(),
});

/** Add or edit a task. The checklist box takes one step per line; a line starting with [x] is already done. */
export async function saveTask(_prev: Result, fd: FormData): Promise<Result> {
  const ctx = await admin();
  if (!ctx) return { error: "Only the admin can change tasks." };
  const p = TaskSchema.safeParse(Object.fromEntries(fd));
  if (!p.success) return { error: p.error.issues[0]?.message ?? "Please check the form." };
  const { id, checklist, ...rest } = p.data;
  const items = (checklist ?? "")
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .slice(0, 30)
    .map((l) => {
      const done = /^\[x\]/i.test(l);
      return { text: l.replace(/^\[( |x)?\]\s*/i, "").slice(0, 300), done };
    })
    .filter((i) => i.text);
  const row = { ...rest, checklist: items, updated_at: new Date().toISOString() };
  const { error } = id ? await ctx.supabase.from("admin_tasks").update(row).eq("id", id) : await ctx.supabase.from("admin_tasks").insert({ ...row, status: "todo" });
  if (error) return { error: friendly(error.message) };
  refresh(rest.module);
  return { ok: id ? "Saved." : "Task added." };
}

/** Change a task's status (to do, in progress, done, skipped). */
export async function setTaskStatus(id: string, module: Module, status: "todo" | "doing" | "done" | "skipped"): Promise<Result> {
  const ctx = await admin();
  if (!ctx) return { error: "Only the admin can change tasks." };
  if (!z.string().uuid().safeParse(id).success || !MODULES.includes(module)) return { error: "Unknown task." };
  if (!["todo", "doing", "done", "skipped"].includes(status)) return { error: "Unknown status." };
  const now = new Date().toISOString();
  const { error } = await ctx.supabase
    .from("admin_tasks")
    .update({ status, done_at: status === "done" ? now : null, updated_at: now })
    .eq("id", id);
  if (error) return { error: friendly(error.message) };
  refresh(module);
  return { ok: "Saved." };
}

/** Tick or untick one checklist step. When every step is ticked the task moves to Done; unticking reopens it. */
export async function toggleCheck(id: string, module: Module, index: number): Promise<Result> {
  const ctx = await admin();
  if (!ctx) return { error: "Only the admin can change tasks." };
  if (!z.string().uuid().safeParse(id).success || !MODULES.includes(module)) return { error: "Unknown task." };
  const { data, error } = await ctx.supabase.from("admin_tasks").select("checklist, status").eq("id", id).single();
  if (error || !data) return { error: friendly(error?.message ?? "") };
  const list = normChecklist(data.checklist);
  if (!list[index]) return { error: "That step is gone. Refresh the page." };
  list[index] = { ...list[index], done: !list[index].done };
  const all = list.length > 0 && list.every((i) => i.done);
  const now = new Date().toISOString();
  let status = data.status as string;
  if (all && status !== "done") status = "done";
  else if (!all && status === "done") status = "doing";
  else if (!all && status === "todo" && list.some((i) => i.done)) status = "doing";
  const { error: e2 } = await ctx.supabase
    .from("admin_tasks")
    .update({ checklist: list, status, done_at: status === "done" ? now : null, updated_at: now })
    .eq("id", id);
  if (e2) return { error: friendly(e2.message) };
  refresh(module);
  return { ok: "Saved." };
}

export async function deleteTask(id: string, module: Module): Promise<Result> {
  const ctx = await admin();
  if (!ctx) return { error: "Only the admin can change tasks." };
  if (!z.string().uuid().safeParse(id).success || !MODULES.includes(module)) return { error: "Unknown task." };
  const { error } = await ctx.supabase.from("admin_tasks").delete().eq("id", id);
  if (error) return { error: friendly(error.message) };
  refresh(module);
  return { ok: "Deleted." };
}

const FileSchema = z.object({
  id: z.string().uuid().optional().or(z.literal("").transform(() => undefined)),
  module: z.enum(MODULES),
  title: z.string().trim().min(1, "Please give the file a name.").max(200),
  url: z
    .string()
    .trim()
    .max(500)
    .refine((s) => !s || /^https?:\/\//i.test(s), "Links start with https://")
    .transform((s) => s || null)
    .nullable()
    .optional(),
  kind: opt(40),
  status: z.enum(["draft", "review", "final"]).default("draft"),
  notes: opt(2000),
});

/** Add or edit a working file (a link to Google Drive, a Claude Doc or any page). */
export async function saveFile(_prev: Result, fd: FormData): Promise<Result> {
  const ctx = await admin();
  if (!ctx) return { error: "Only the admin can change files." };
  const p = FileSchema.safeParse(Object.fromEntries(fd));
  if (!p.success) return { error: p.error.issues[0]?.message ?? "Please check the form." };
  const { id, ...row } = p.data;
  const data = { ...row, updated_at: new Date().toISOString() };
  const { error } = id ? await ctx.supabase.from("admin_files").update(data).eq("id", id) : await ctx.supabase.from("admin_files").insert(data);
  if (error) return { error: friendly(error.message) };
  refresh(row.module);
  return { ok: id ? "Saved." : "File added." };
}

export async function deleteFile(id: string, module: Module): Promise<Result> {
  const ctx = await admin();
  if (!ctx) return { error: "Only the admin can change files." };
  if (!z.string().uuid().safeParse(id).success || !MODULES.includes(module)) return { error: "Unknown file." };
  const { error } = await ctx.supabase.from("admin_files").delete().eq("id", id);
  if (error) return { error: friendly(error.message) };
  refresh(module);
  return { ok: "Deleted." };
}
