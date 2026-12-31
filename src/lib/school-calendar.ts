import type { SupabaseClient } from "@supabase/supabase-js";
import { owed, vnd, type Bill, type Payment } from "@/lib/fees";
import { addDays, fromVn, vnParts } from "@/lib/schedule";

/**
 * cô An's school calendar (Vu, 18 Dec 2026): everything the school has on each day, from the site's own data.
 * Read with the admin's own client (RLS lets the admin read every row); nothing is written here.
 */
export type Layer = "classes" | "homework" | "fees" | "people" | "marketing" | "research" | "content";

export const LAYERS: { key: Layer; label: string; icon: string; chip: string }[] = [
  { key: "classes", label: "Class sessions", icon: "🧑‍🏫", chip: "border-lime-700 bg-lime-100" },
  { key: "homework", label: "Homework and tests due", icon: "📝", chip: "border-ink-2 bg-lilac-100" },
  { key: "fees", label: "Fees due", icon: "💵", chip: "border-rose-500 bg-rose-100" },
  { key: "people", label: "Trial requests and level checks", icon: "👋", chip: "border-sky-700 bg-sky-100" },
  { key: "marketing", label: "Marketing tasks", icon: "📣", chip: "border-tang-600 bg-tang-100" },
  { key: "research", label: "Research and scholarships", icon: "🎓", chip: "border-ink bg-butter-300" },
  { key: "content", label: "News Lessons and posts", icon: "📰", chip: "border-brand-600 bg-brand-100" },
];

export type SchoolEvent = {
  id: string;
  layer: Exclude<Layer, "content">;
  day: string; // YYYY-MM-DD, Vietnam time
  time: string; // "18:00" or "" for all-day
  title: string;
  sub: string;
  href: string;
  warn?: boolean; // overdue fee, unhandled request
};

/** Which layers to show, from ?hide=fees,content. Unknown words are ignored. */
export function parseHidden(hide: string | undefined): Set<Layer> {
  const keys = new Set(LAYERS.map((l) => l.key));
  return new Set((hide ?? "").split(",").filter((k): k is Layer => keys.has(k as Layer)));
}

export function hideHref(base: string, hidden: Set<Layer>, toggle: Layer) {
  const next = new Set(hidden);
  if (next.has(toggle)) next.delete(toggle);
  else next.add(toggle);
  const sep = base.includes("?") ? "&" : "?";
  return next.size ? `${base}${sep}hide=${[...next].join(",")}` : base;
}

/** "1 class session", "3 class sessions". */
export const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

const firstName = (full: string | null | undefined) => (full ?? "").trim().split(/\s+/).slice(-1)[0] || "";

/** Every school event from `start` to `end` (dates in Vietnam time, both included). */
export async function loadSchoolEvents(supabase: SupabaseClient, start: string, end: string, today: string, hidden = new Set<Layer>()): Promise<SchoolEvent[]> {
  const from = fromVn(start, "00:00")!;
  const to = fromVn(addDays(end, 1), "00:00")!;
  const want = (l: Layer) => !hidden.has(l);
  const none = Promise.resolve({ data: [] as never[] });

  const [sessions, homework, fees, trials, checks] = await Promise.all([
    want("classes")
      ? supabase.from("class_sessions").select("id, class_id, starts_at, minutes, topic, place").gte("starts_at", from).lt("starts_at", to).order("starts_at").limit(2000)
      : none,
    want("homework")
      ? supabase.from("assignments").select("id, class_id, title, due_at").gte("due_at", from).lt("due_at", to).limit(2000)
      : none,
    want("fees")
      ? supabase.from("fee_records").select("id, student_id, class_id, period, amount, status, paid_on, due_date").eq("status", "due").gte("due_date", start).lte("due_date", end).limit(5000)
      : none,
    want("people")
      ? supabase.from("messages").select("id, name, handled, created_at").eq("topic", "trial").gte("created_at", from).lt("created_at", to).limit(500)
      : none,
    want("people")
      ? supabase.from("level_checks").select("*").gte("taken_at", from).lt("taken_at", to).limit(1000)
      : none,
  ]);

  type S = { id: string; class_id: string; starts_at: string; minutes: number; topic: string | null; place: string | null };
  type A = { id: string; class_id: string; title: string; due_at: string };
  type T = { id: string; name: string; handled: boolean; created_at: string };
  type L = { id: string; student_id: string; level: string | null; band?: number | null; kind?: string | null; score: number; total: number; taken_at: string };
  const S_ = (sessions.data ?? []) as S[];
  const A_ = (homework.data ?? []) as A[];
  const bills = (fees.data ?? []) as (Bill & { due_date: string })[];
  const T_ = (trials.data ?? []) as T[];
  const L_ = (checks.data ?? []) as L[];

  // Payments, class names, lead teachers and assistants, in one go.
  const classIds = [...new Set([...S_.map((s) => s.class_id), ...A_.map((a) => a.class_id), ...bills.map((f) => f.class_id).filter(Boolean)])] as string[];
  const billGroups = Array.from({ length: Math.ceil(bills.length / 200) }, (_, i) => bills.slice(i * 200, i * 200 + 200).map((b) => b.id));
  const [paid, { data: classRows }, { data: helpers }] = await Promise.all([
    Promise.all(billGroups.map((g) => supabase.from("fee_payments").select("id, fee_id, amount, paid_on, method, note").in("fee_id", g))),
    classIds.length ? supabase.from("classes").select("id, name, teacher_id").in("id", classIds) : none,
    classIds.length ? supabase.from("class_teachers").select("class_id, teacher_id, role").in("class_id", classIds) : none,
  ]);
  // Money still owed after part payments; bills fully paid by instalments drop off.
  const payments = paid.flatMap((r) => (r.data ?? []) as Payment[]);
  const F_ = bills.map((b) => ({ class_id: b.class_id, due_date: b.due_date, amount: owed(b, payments) })).filter((f) => f.amount > 0);
  const classes = new Map(((classRows ?? []) as { id: string; name: string; teacher_id: string | null }[]).map((c) => [c.id, c]));
  const team = new Map<string, string[]>();
  for (const h of (helpers ?? []) as { class_id: string; teacher_id: string; role: string | null }[]) team.set(h.class_id, [...(team.get(h.class_id) ?? []), h.teacher_id]);
  const peopleIds = [...new Set([...[...classes.values()].map((c) => c.teacher_id), ...[...team.values()].flat(), ...L_.map((l) => l.student_id)].filter(Boolean))] as string[];
  const { data: peopleRows } = peopleIds.length ? await supabase.from("profiles").select("id, full_name").in("id", peopleIds) : { data: [] };
  const names = new Map(((peopleRows ?? []) as { id: string; full_name: string }[]).map((p) => [p.id, p.full_name || "Student"]));
  const className = (id: string | null) => (id && classes.get(id)?.name) || "No class";
  const teachers = (cid: string) => {
    const c = classes.get(cid);
    const ids = [c?.teacher_id, ...(team.get(cid) ?? [])].filter((x, i, a): x is string => !!x && a.indexOf(x) === i);
    return ids.map((t) => firstName(names.get(t))).filter(Boolean).join(", ");
  };

  const out: SchoolEvent[] = [];
  for (const s of S_) {
    const p = vnParts(s.starts_at);
    const ends = vnParts(new Date(s.starts_at).getTime() + s.minutes * 60_000).hh;
    const who = teachers(s.class_id);
    out.push({
      id: `s-${s.id}`,
      layer: "classes",
      day: p.date,
      time: p.hh,
      title: className(s.class_id),
      sub: [`${p.hh}–${ends}`, who && `with ${who}`, s.topic].filter(Boolean).join(" · "),
      href: `/teacher/classes/${s.class_id}/schedule`,
    });
  }
  // Homework: one line per class and day (a course plan sets several pieces for the same day).
  const hw = new Map<string, A[]>();
  for (const a of A_) {
    const k = `${a.class_id}|${vnParts(a.due_at).date}`;
    hw.set(k, [...(hw.get(k) ?? []), a]);
  }
  for (const [k, list] of hw) {
    const p = vnParts(list[0].due_at);
    const one = list.length === 1;
    out.push({
      id: `a-${k}`,
      layer: "homework",
      day: p.date,
      time: one && p.hh !== "23:59" ? p.hh : "",
      title: one ? `Due: ${list[0].title}` : `${list.length} pieces of homework due`,
      sub: className(list[0].class_id),
      href: `/teacher/classes/${list[0].class_id}`,
    });
  }
  // Fees: one line per class and day, so a class of 12 is one line, not 12.
  const feeGroups = new Map<string, { cid: string | null; day: string; n: number; sum: number }>();
  for (const f of F_) {
    const k = `${f.class_id ?? "-"}|${f.due_date}`;
    const g = feeGroups.get(k) ?? { cid: f.class_id, day: f.due_date, n: 0, sum: 0 };
    g.n += 1;
    g.sum += f.amount;
    feeGroups.set(k, g);
  }
  for (const [k, g] of feeGroups) {
    const late = g.day < today;
    out.push({
      id: `f-${k}`,
      layer: "fees",
      day: g.day,
      time: "",
      title: `${g.n} ${g.n === 1 ? "fee" : "fees"} ${late ? "overdue" : "due"}`,
      sub: `${className(g.cid)} · ${vnd(g.sum)}`,
      href: "/admin/fees",
      warn: late,
    });
  }
  for (const t of T_) {
    const p = vnParts(t.created_at);
    out.push({
      id: `t-${t.id}`,
      layer: "people",
      day: p.date,
      time: p.hh,
      title: `Trial lesson request: ${t.name}`,
      sub: t.handled ? "Answered" : "Not answered yet",
      href: "/admin/messages",
      warn: !t.handled,
    });
  }
  for (const l of L_) {
    const p = vnParts(l.taken_at);
    out.push({
      id: `l-${l.id}`,
      layer: "people",
      day: p.date,
      time: p.hh,
      title: `Level check: ${names.get(l.student_id) ?? "Student"}`,
      sub: [l.band != null ? `IELTS band ${l.band}` : l.level, `${l.score}/${l.total}`].filter(Boolean).join(" · "),
      href: `/admin/people/${l.student_id}`,
    });
  }
  return out.sort((a, b) => a.day.localeCompare(b.day) || (a.time || "99").localeCompare(b.time || "99"));
}

export const EVENT_STYLE: Record<SchoolEvent["layer"], string> = {
  classes: "border-lime-700 bg-lime-100",
  homework: "border-ink-2 bg-lilac-100",
  fees: "border-rose-500 bg-rose-100",
  people: "border-sky-700 bg-sky-100",
  marketing: "border-tang-600 bg-tang-100",
  research: "border-ink bg-butter-300",
};
export const EVENT_ICON: Record<SchoolEvent["layer"], string> = { classes: "🧑‍🏫", homework: "📝", fees: "💵", people: "👋", marketing: "📣", research: "🎓" };
