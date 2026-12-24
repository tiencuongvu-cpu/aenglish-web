/**
 * Reminder emails for the Admin Growth sections (Research & Scholarship, Marketing). Server only.
 *
 * Once a day (first hourly check after 8 AM Vietnam time) it looks at open tasks in admin_tasks (both
 * modules) and at scholarships still being watched or prepared, and sends ONE digest to the approval
 * email (APPROVAL_EMAIL) with everything that is 30, 14 or 3 days away, or late. Each step is sent once
 * per item: the day numbers already sent are kept in the item's `reminded` column (0 = late).
 * Nothing is sent in demo mode, without email settings, or when GROWTH_REMINDERS_DISABLED=1.
 */
import { DEMO } from "@/lib/demo/mode";
import { approvalEmail, esc, layout, mailReady, sendMail, SITE } from "@/lib/mail";
import { vnToday } from "@/lib/schedule";
import { createAdminClient } from "@/lib/supabase/server";
import { daysUntil, niceDate } from "./dates";
import { MARKETING_TASKS } from "./marketing-plan";
import { refKey, starterRecord, type TaskDef } from "./repeat-tasks";

const STEPS = [30, 14, 3] as const;

/** Which reminder step a date is at today: 0 when late, 3/14/30 when within that many days, null otherwise. */
export function reminderStep(due: string, today: string): number | null {
  const d = daysUntil(due, today);
  if (d < 0) return 0;
  for (const s of [...STEPS].reverse()) if (d <= s) return s;
  return null;
}

/** True when this step is new: not sent before, and no nearer step was sent already. */
export function shouldSend(step: number, reminded: number[]) {
  if (reminded.includes(step)) return false;
  if (step === 0) return true;
  return !reminded.some((r) => r === 0 || r < step);
}

type Item = { table: "admin_tasks" | "scholarships"; id: string; reminded: number[]; step: number; line: string; href: string; due: string; starter?: TaskDef };

export async function runGrowthReminders(today = vnToday()) {
  const to = approvalEmail();
  if (!to || !mailReady()) return { sent: 0, items: 0, reason: "Email is not set up." };
  const db = createAdminClient();
  const items: Item[] = [];

  const tasks = await db.from("admin_tasks").select("*").in("status", ["todo", "doing"]).not("due_on", "is", null);
  if (!tasks.error) {
    for (const t of (tasks.data ?? []) as { id: string; module: string; title: string; due_on: string; reminded: number[] | null; repeat?: string | null; ref_key: string | null }[]) {
      // Repeating tasks (Marketing, update 035) restart every period, so a date reminder would fire every day.
      if ((t.repeat ?? "none") !== "none") continue;
      const step = reminderStep(t.due_on, today);
      const reminded = t.reminded ?? [];
      if (step === null || !shouldSend(step, reminded)) continue;
      const area = t.module === "marketing" ? "Marketing" : "Research & Scholarship";
      items.push({ table: "admin_tasks", id: t.id, reminded, step, due: t.due_on, line: `${area}: ${t.title}`, href: `${SITE}/admin/${t.module}/tasks#t-${t.module === "marketing" && t.ref_key?.startsWith("marketing:") ? t.ref_key.slice(10) : t.id}` });
    }
  }
  // Marketing milestones live in code (marketing-plan.ts) and get a row only once ticked, put away or
  // reminded about; the ones with no row yet are checked here, and the reminder makes their row.
  const saved = await db.from("admin_tasks").select("ref_key").eq("module", "marketing").not("ref_key", "is", null);
  if (!saved.error) {
    const has = new Set(((saved.data ?? []) as { ref_key: string }[]).map((r) => r.ref_key));
    for (const def of MARKETING_TASKS) {
      if (def.kind !== "once" || !def.due || has.has(refKey("marketing", def.key))) continue;
      const step = reminderStep(def.due, today);
      if (step === null || !shouldSend(step, [])) continue;
      items.push({ table: "admin_tasks", id: "", reminded: [], step, due: def.due, line: `Marketing: ${def.title}`, href: `${SITE}/admin/marketing/tasks#t-${def.key}`, starter: def });
    }
  }
  const sch = await db.from("scholarships").select("id, name, closes_on, status, reminded").in("status", ["watching", "preparing"]).not("closes_on", "is", null);
  if (!sch.error) {
    for (const s of (sch.data ?? []) as { id: string; name: string; closes_on: string; reminded: number[] | null }[]) {
      const step = reminderStep(s.closes_on, today);
      const reminded = s.reminded ?? [];
      if (step === null || !shouldSend(step, reminded)) continue;
      items.push({ table: "scholarships", id: s.id, reminded, step, due: s.closes_on, line: `Scholarship closes: ${s.name}`, href: `${SITE}/admin/research/scholarships#s-${s.id}` });
    }
  }
  if (!items.length) return { sent: 0, items: 0 };

  items.sort((a, b) => a.due.localeCompare(b.due));
  const when = (i: Item) => (i.step === 0 ? `was due ${niceDate(i.due)}` : `due ${niceDate(i.due)} (${daysUntil(i.due, today)} days)`);
  const late = items.filter((i) => i.step === 0).length;
  const subject = late ? `${late} late, ${items.length - late} coming up: Aenglish plan` : `${items.length} coming up in the Aenglish plan`;
  const home = `${SITE}/admin/${items.every((i) => i.href.includes("/admin/marketing")) ? "marketing" : "research"}`;
  const text = items.map((i) => `- ${i.line}, ${when(i)}\n  ${i.href}`).join("\n") + `\n\nOpen the dashboard: ${home}`;
  const html = layout(
    "Coming up in your plan",
    `<ul style="padding-left:18px">${items.map((i) => `<li style="margin:6px 0"><a href="${i.href}" style="color:#1b1a2e;font-weight:bold">${esc(i.line)}</a><br><span style="color:${i.step === 0 ? "#be123c" : "#6b6880"}">${esc(when(i))}</span></li>`).join("")}</ul>`,
    ["Open the dashboard", home],
  );
  const r = await sendMail(to, subject, text, html);
  if (!r.sent) return { sent: 0, items: items.length, reason: r.reason };
  for (const i of items) {
    if (i.starter) await db.from("admin_tasks").insert({ ...starterRecord("marketing", i.starter), reminded: [i.step] });
    else await db.from(i.table).update({ reminded: [...i.reminded, i.step] }).eq("id", i.id);
  }
  return { sent: 1, items: items.length };
}

let started = false;
let lastDay = "";

/** Started once from src/instrumentation.ts: checks every hour, sends at most one digest a day, 8 AM–8 PM Vietnam time. */
export function startGrowthReminders() {
  if (started || DEMO || process.env.GROWTH_REMINDERS_DISABLED === "1") return;
  started = true;
  const tick = async () => {
    try {
      const hour = new Date(Date.now() + 7 * 3600_000).getUTCHours();
      const today = vnToday();
      if (hour < 8 || hour >= 20 || lastDay === today) return;
      lastDay = today;
      const r = await runGrowthReminders(today);
      if (r.sent) console.log(`[growth-reminders] digest with ${r.items} items`);
    } catch (e) {
      console.error("[growth-reminders]", e instanceof Error ? e.message : e);
    }
  };
  setTimeout(() => void tick(), 12 * 60_000).unref?.();
  setInterval(() => void tick(), 3600_000).unref?.();
}
