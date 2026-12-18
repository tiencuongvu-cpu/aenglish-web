"use server";

/**
 * Actions for Admin > Marketing (updates 034 + 035): tick, add and put away tasks in the shared admin_tasks table,
 * and the weekly channel numbers. Admin only. A starter task is stored the first time it is ticked or put away.
 */
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { vnToday } from "@/lib/schedule";
import { refKey, starterRecord, weekStart } from "@/lib/growth/repeat-tasks";
import {
  CHANNELS,
  FLAG_CAPACITY,
  FLAG_VIDEOS,
  MARKETING_TASKS,
} from "@/lib/growth/marketing-plan";

const NEEDS_UPDATE =
  "Run database updates 034 and 035 first (Vu: SQL Editor), then try again.";

async function adminCtx() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("You are not signed in.");
  const { data: p } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();
  if (p?.role !== "admin") throw new Error("Only the admin can do this.");
  return { supabase, userId: user.id };
}

const Module = z.enum(["marketing", "research"]);
// A starter task key ("mkt.d.followup") or the id of a task cô An added.
const Key = z.string().regex(/^([a-z]+\.[a-z0-9.\-]{1,70}|[0-9a-f-]{36})$/);

function refresh(mod: string) {
  revalidatePath(`/admin/${mod}`, "layout");
}

/** The starter task a key stands for (marketing only for now; research tasks come from the shared kit). */
function starter(mod: string, key: string) {
  if (mod !== "marketing") return null;
  const def = MARKETING_TASKS.find((t) => t.key === key);
  if (def) return def;
  if (key === FLAG_VIDEOS)
    return {
      key,
      kind: "once" as const,
      title:
        "Move-up condition: three organic videos did twice the usual views",
    };
  if (key === FLAG_CAPACITY)
    return {
      key,
      kind: "once" as const,
      title: "Move-up condition: room in classes for 10 more students",
    };
  return null;
}

/** Find the admin_tasks row of a task: a starter task by its ref_key, one cô An added by its id. */
async function findRow(
  supabase: Awaited<ReturnType<typeof createClient>>,
  mod: string,
  key: string,
) {
  const q = supabase.from("admin_tasks").select("id, module");
  return /^[0-9a-f-]{36}$/.test(key)
    ? q.eq("id", key).maybeSingle()
    : q.eq("ref_key", refKey(mod as "marketing", key)).maybeSingle();
}

/** Tick a task done for today / this week / this month, or untick it. */
export async function toggleTask(fd: FormData) {
  const { supabase } = await adminCtx();
  const mod = Module.parse(fd.get("module"));
  const key = Key.parse(fd.get("key"));
  const done = fd.get("done") === "1";
  const { data: existing, error: readErr } = await findRow(supabase, mod, key);
  if (readErr) return { error: NEEDS_UPDATE };
  if (existing && existing.module !== mod)
    return { error: "This task belongs to another section." };
  const patch = {
    status: done ? "done" : "todo",
    done_at: done ? new Date().toISOString() : null,
    updated_at: new Date().toISOString(),
  };
  if (existing) {
    const { error } = await supabase
      .from("admin_tasks")
      .update(patch)
      .eq("id", existing.id);
    if (error) return { error: error.message };
  } else {
    const def = starter(mod, key);
    if (!def) return { error: "This task is no longer in the plan." };
    const { error } = await supabase
      .from("admin_tasks")
      .insert({ ...starterRecord(mod, def), ...patch });
    if (error)
      return {
        error:
          error.code === "42703" || error.code === "42P01"
            ? NEEDS_UPDATE
            : error.message,
      };
  }
  refresh(mod);
}

const NewTask = z.object({
  module: Module,
  title: z.string().trim().min(2, "Give the task a short title.").max(200),
  detail: z.string().trim().max(1000).optional(),
  kind: z.enum(["once", "daily", "weekly", "monthly"]),
  due_on: z
    .union([z.literal(""), z.string().regex(/^\d{4}-\d{2}-\d{2}$/)])
    .optional(),
  href: z
    .union([
      z.literal(""),
      z
        .string()
        .trim()
        .regex(
          /^\/[^\s]{0,299}$/,
          "A link must be a page of this site, starting with /.",
        ),
    ])
    .optional(),
});

/** Add your own task (one-off with a date, or repeating). */
export async function addTask(fd: FormData) {
  const { supabase } = await adminCtx();
  const p = NewTask.safeParse(Object.fromEntries(fd));
  if (!p.success)
    return { error: p.error.issues[0]?.message ?? "Check the form." };
  const v = p.data;
  if (v.kind === "once" && !v.due_on)
    return { error: "Pick the date this task is due." };
  const { error } = await supabase.from("admin_tasks").insert({
    module: v.module,
    kind: "task",
    title: v.title,
    detail: v.detail || null,
    due_on: v.kind === "once" ? v.due_on : null,
    link: v.href || null,
    repeat: v.kind === "once" ? "none" : v.kind,
    status: "todo",
  });
  if (error)
    return {
      error:
        error.code === "42P01" || error.code === "42703"
          ? NEEDS_UPDATE
          : error.message,
    };
  refresh(v.module);
}

/** Put a task away (status skipped: it no longer shows), or bring it back. */
export async function archiveTask(fd: FormData) {
  const { supabase } = await adminCtx();
  const mod = Module.parse(fd.get("module"));
  const key = Key.parse(fd.get("key"));
  const archived = fd.get("archived") !== "0";
  const { data: existing, error: readErr } = await findRow(supabase, mod, key);
  if (readErr) return { error: NEEDS_UPDATE };
  if (existing && existing.module !== mod)
    return { error: "This task belongs to another section." };
  const patch = {
    status: archived ? "skipped" : "todo",
    done_at: null,
    updated_at: new Date().toISOString(),
  };
  if (existing) {
    const { error } = await supabase
      .from("admin_tasks")
      .update(patch)
      .eq("id", existing.id);
    if (error) return { error: error.message };
  } else {
    const def = starter(mod, key);
    if (!def) return { error: "This task is no longer in the plan." };
    const { error } = await supabase
      .from("admin_tasks")
      .insert({ ...starterRecord(mod, def), ...patch });
    if (error)
      return {
        error:
          error.code === "42703" || error.code === "42P01"
            ? NEEDS_UPDATE
            : error.message,
      };
  }
  refresh(mod);
}

const int = (v: FormDataEntryValue | null, max: number) => {
  const s = String(v ?? "").replace(/[\s,.]/g, "");
  if (!s) return null;
  const n = Number(s);
  return Number.isInteger(n) && n >= 0 && n <= max ? n : NaN;
};

/** Save one week's numbers for every channel that has something typed in. Empty rows are skipped. */
export async function saveNumbers(fd: FormData) {
  const { supabase, userId } = await adminCtx();
  const raw = String(fd.get("week") ?? "");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(raw)) return { error: "Pick the week." };
  const week = weekStart(raw);
  if (week > weekStart(vnToday()))
    return { error: "That week has not started yet." };
  const rows = [];
  for (const c of CHANNELS) {
    const spend = int(fd.get(`${c.key}.spend`), 1_000_000_000);
    const posts = int(fd.get(`${c.key}.posts`), 10_000);
    const followers = int(fd.get(`${c.key}.followers`), 100_000_000);
    const leads = int(fd.get(`${c.key}.leads`), 100_000);
    if ([spend, posts, followers, leads].some((n) => Number.isNaN(n)))
      return { error: `Check the numbers for ${c.label}: whole numbers only.` };
    if (spend == null && posts == null && followers == null && leads == null)
      continue;
    rows.push({
      week_start: week,
      channel: c.key,
      spend: spend ?? 0,
      posts: posts ?? 0,
      followers,
      leads: leads ?? 0,
      created_by: userId,
      updated_at: new Date().toISOString(),
    });
  }
  if (!rows.length) return { error: "Type at least one number." };
  const { error } = await supabase
    .from("marketing_numbers")
    .upsert(rows, { onConflict: "week_start,channel" });
  if (error)
    return { error: error.code === "42P01" ? NEEDS_UPDATE : error.message };
  refresh("marketing");
}

/** Remove one channel's numbers for one week. */
export async function deleteNumbers(fd: FormData) {
  const { supabase } = await adminCtx();
  const id = z.string().uuid().parse(fd.get("id"));
  const { error } = await supabase
    .from("marketing_numbers")
    .delete()
    .eq("id", id);
  if (error) return { error: error.message };
  refresh("marketing");
}
