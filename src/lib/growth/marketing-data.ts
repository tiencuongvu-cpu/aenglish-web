/**
 * Live numbers for Admin > Marketing, read from the tables the website already fills:
 * level_checks (level checks), messages (trial requests, course registrations),
 * fee_records + fee_payments (new paying students and their fees), profiles (teacher sign-ups and approvals),
 * plus marketing_numbers (what cô An types in each Friday) and the shared admin_tasks (updates 034 + 035).
 * Test accounts are left out everywhere. All months are Vietnam months ("YYYY-MM").
 */
import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import { loadFees } from "@/lib/fees-data";
import { vnParts, vnToday } from "@/lib/schedule";
import {
  ADMIN_TASK_COLUMNS,
  addDays,
  rowFromAdminTask,
  weekStart,
  type AdminTaskRecord,
  type TaskRow,
} from "@/lib/growth/repeat-tasks";
import { MONTH_TARGETS } from "./marketing-plan";
import { FILE_COLS, type FileRow } from "./types";

type Supa = Awaited<ReturnType<typeof createClient>>;

export const FIRST_MONTH = "2026-12";

export type MonthFigures = {
  month: string;
  checks: number;
  trials: number;
  registrations: number;
  newStudents: number;
  newStudentFees: number;
  teacherSignups: number;
  teachersApproved: number;
  spend: number;
  posts: number;
  leads: number;
};

export type NumbersRow = {
  id: string;
  week_start: string;
  channel: string;
  spend: number;
  posts: number;
  followers: number | null;
  leads: number;
  note: string | null;
};

export type MarketingData = {
  today: string;
  months: MonthFigures[];
  /** Level checks since the start, all months. */
  totalChecks: number;
  numbers: NumbersRow[];
  tasks: TaskRow[];
  /** False until updates 034 and 035 have been run (tasks and numbers then stay empty). */
  ready: boolean;
  /** Newest followers entered for each channel, with the week it was entered. */
  latestFollowers: Record<string, { followers: number; week: string }>;
};

const monthOf = (iso: string) => vnParts(iso).date.slice(0, 7);

export function monthsFrom(first: string, last: string) {
  const out: string[] = [];
  let [y, m] = first.split("-").map(Number);
  const [ly, lm] = last.split("-").map(Number);
  while (y < ly || (y === ly && m <= lm)) {
    out.push(`${y}-${String(m).padStart(2, "0")}`);
    m += 1;
    if (m > 12) {
      m = 1;
      y += 1;
    }
  }
  return out;
}

export async function loadMarketing(
  supabase: Supa,
  today = vnToday(),
): Promise<MarketingData> {
  const startIso = `${FIRST_MONTH}-01T00:00:00+07:00`;
  const thisMonth = today.slice(0, 7);
  const months = monthsFrom(
    FIRST_MONTH < thisMonth ? FIRST_MONTH : thisMonth,
    thisMonth > FIRST_MONTH ? thisMonth : FIRST_MONTH,
  );
  const [tests, checks, msgs, teachers, fees, numbers, tasks] =
    await Promise.all([
      supabase.from("profiles").select("id").eq("is_test", true),
      supabase
        .from("level_checks")
        .select("student_id, taken_at")
        .gte("taken_at", startIso)
        .limit(20000),
      supabase
        .from("messages")
        .select("topic, created_at")
        .in("topic", ["trial", "course"])
        .gte("created_at", startIso)
        .limit(20000),
      supabase
        .from("profiles")
        .select("id, status, created_at, is_test")
        .eq("role", "teacher")
        .gte("created_at", startIso),
      loadFees(supabase),
      supabase
        .from("marketing_numbers")
        .select("id, week_start, channel, spend, posts, followers, leads, note")
        .order("week_start", { ascending: false })
        .limit(800),
      supabase
        .from("admin_tasks")
        .select(ADMIN_TASK_COLUMNS)
        .eq("module", "marketing"),
    ]);
  const test = new Set(
    ((tests.data ?? []) as { id: string }[]).map((r) => r.id),
  );
  const fig = new Map<string, MonthFigures>(
    months.map((m) => [
      m,
      {
        month: m,
        checks: 0,
        trials: 0,
        registrations: 0,
        newStudents: 0,
        newStudentFees: 0,
        teacherSignups: 0,
        teachersApproved: 0,
        spend: 0,
        posts: 0,
        leads: 0,
      },
    ]),
  );
  const bump = (m: string, k: keyof Omit<MonthFigures, "month">, n = 1) => {
    const f = fig.get(m);
    if (f) f[k] += n;
  };

  let totalChecks = 0;
  for (const c of (checks.data ?? []) as {
    student_id: string;
    taken_at: string;
  }[]) {
    if (test.has(c.student_id)) continue;
    totalChecks += 1;
    bump(monthOf(c.taken_at), "checks");
  }
  for (const m of (msgs.data ?? []) as {
    topic: string;
    created_at: string;
  }[]) {
    const mm = monthOf(m.created_at);
    // Teacher enquiries ("teach") are not counted here: a teacher counts once, when the account is made (below).
    if (m.topic === "trial") bump(mm, "trials");
    else if (m.topic === "course") bump(mm, "registrations");
  }
  for (const t of (teachers.data ?? []) as {
    id: string;
    status: string;
    created_at: string;
    is_test: boolean;
  }[]) {
    if (t.is_test) continue;
    const mm = monthOf(t.created_at);
    bump(mm, "teacherSignups");
    if (t.status === "active") bump(mm, "teachersApproved");
  }

  // New paying students: the month of each student's first payment, and what they paid in that month.
  const billStudent = new Map(fees.bills.map((b) => [b.id, b.student_id]));
  const paid: { student: string; on: string; amount: number }[] = [];
  const withPayments = new Set(fees.payments.map((p) => p.fee_id));
  for (const p of fees.payments) {
    const s = billStudent.get(p.fee_id);
    if (s && !test.has(s))
      paid.push({ student: s, on: p.paid_on, amount: p.amount });
  }
  for (const b of fees.bills)
    if (
      b.status === "paid" &&
      b.paid_on &&
      !withPayments.has(b.id) &&
      !test.has(b.student_id)
    )
      paid.push({ student: b.student_id, on: b.paid_on, amount: b.amount });
  const first = new Map<string, string>();
  for (const p of paid)
    if (!first.has(p.student) || p.on < first.get(p.student)!)
      first.set(p.student, p.on);
  for (const [s, on] of first) {
    const mm = on.slice(0, 7);
    bump(mm, "newStudents");
    for (const p of paid)
      if (p.student === s && p.on.slice(0, 7) === mm)
        bump(mm, "newStudentFees", p.amount);
  }

  const ready = !numbers.error && !tasks.error;
  const rows = ready ? ((numbers.data ?? []) as NumbersRow[]) : [];
  const latestFollowers: MarketingData["latestFollowers"] = {};
  for (const r of rows) {
    bump(r.week_start.slice(0, 7), "spend", r.spend);
    bump(r.week_start.slice(0, 7), "posts", r.posts);
    bump(r.week_start.slice(0, 7), "leads", r.leads);
    if (r.followers != null && !latestFollowers[r.channel])
      latestFollowers[r.channel] = {
        followers: r.followers,
        week: r.week_start,
      };
  }
  return {
    today,
    months: months.map((m) => fig.get(m)!),
    totalChecks,
    numbers: rows,
    tasks: ready
      ? ((tasks.data ?? []) as unknown as AdminTaskRecord[]).map(
          rowFromAdminTask,
        )
      : [],
    ready,
    latestFollowers,
  };
}

/** Only the saved task state (for pages that need nothing else). */
export async function loadMarketingTasks(supabase: Supa) {
  const r = await supabase
    .from("admin_tasks")
    .select(ADMIN_TASK_COLUMNS)
    .eq("module", "marketing");
  return {
    rows: r.error
      ? ([] as TaskRow[])
      : ((r.data ?? []) as unknown as AdminTaskRecord[]).map(rowFromAdminTask),
    ready: !r.error,
  };
}

/** The marketing task rows once per request (the header and the page share them). */
export const loadMarketingTaskRows = cache(async () =>
  loadMarketingTasks(await createClient()),
);

/** Working files of the Marketing section (shared table admin_files, update 034). */
export const loadMarketingFiles = cache(async () => {
  const supabase = await createClient();
  const r = await supabase
    .from("admin_files")
    .select(FILE_COLS)
    .eq("module", "marketing")
    .order("updated_at", { ascending: false });
  return (r.error ? [] : (r.data ?? [])) as FileRow[];
});

/** Target for a month, or the nearest one we have. */
export function targetFor(month: string) {
  if (MONTH_TARGETS[month]) return MONTH_TARGETS[month];
  const keys = Object.keys(MONTH_TARGETS).sort();
  return month < keys[0]
    ? MONTH_TARGETS[keys[0]]
    : MONTH_TARGETS[keys[keys.length - 1]];
}

/** How far through a month today is (0–1), to judge "on track". */
export function monthProgress(today: string) {
  const d = Number(today.slice(8));
  const [y, m] = today.slice(0, 7).split("-").map(Number);
  const days = new Date(Date.UTC(y, m, 0)).getUTCDate();
  return d / days;
}

/** Weeks (Monday dates) with at least one channel's numbers entered, newest first. */
export function weeksEntered(rows: NumbersRow[]) {
  return [...new Set(rows.map((r) => r.week_start))].sort().reverse();
}

/** True when each of the last four full weeks has numbers. */
export function fourWeeksTracked(rows: NumbersRow[], today: string) {
  const have = new Set(rows.map((r) => r.week_start));
  const thisWeek = weekStart(today);
  return [1, 2, 3, 4].every((i) => have.has(addDays(thisWeek, -7 * i)));
}

export const pct = (a: number, b: number) =>
  b > 0 ? Math.round((a / b) * 100) : 0;
export const millions = (n: number) =>
  n >= 1_000_000
    ? `${(n / 1_000_000).toLocaleString("en-US", { maximumFractionDigits: 1 })}m đ`
    : `${n.toLocaleString("en-US")}đ`;
