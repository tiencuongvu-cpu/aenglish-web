/**
 * Automatic email notices (Round 3, Vu, 17 Dec 2026). Server only.
 *
 * Four kinds, each sent ONCE (notify_log, migration 024, has a unique row per notice):
 *   homework_late: a class task is past its due date and not handed in (student, and parent copy);
 *   fee_soon:      a fee is due in the next few days and not fully paid (student and parent);
 *   fee_late:      a fee's due date has passed and it is not fully paid (student and parent);
 *   report_new:    the teacher wrote a monthly report that has not been emailed yet (parent);
 *   class_soon:    a class lesson starts in the next few hours (student only; migration 026).
 *
 * Off until the admin turns them on in Admin > Email notices (site_settings key "notices").
 * Students turn them off on their dashboard, parents on their private page (email_prefs).
 * Parents get emails only when they have a private parent link, so every email can carry a stop link.
 */
import { isPlanTask } from "@/lib/course/homework-plan";
import { adsatLateList, adsatNotice, BRAND } from "@/lib/andsat/mail";
import { isDsat } from "@/lib/class-course";
import { DEMO } from "@/lib/demo/mode";
import { owed, vnd, dmy, type Bill, type Payment } from "@/lib/fees";
import { loadContactEmails } from "@/lib/contact-email";
import { approvalEmail, esc, layout, mailReady, sendMail, SITE } from "@/lib/mail";
import { viPeriod } from "@/lib/bilingual";
import { monthName } from "@/lib/parent-report";
import { createAdminClient } from "@/lib/supabase/server";

export type NoticeKind = "homework_late" | "fee_soon" | "fee_late" | "report_new" | "class_soon";
export const KIND_LABEL: Record<NoticeKind, string> = {
  homework_late: "Late homework",
  fee_soon: "Fee due soon",
  fee_late: "Fee overdue",
  report_new: "New monthly report",
  class_soon: "Lesson starts soon",
};

export type NoticeConfig = { enabled: boolean; homework: boolean; fees: boolean; reports: boolean; classes: boolean; parents: boolean; feeDaysBefore: number };
export const DEFAULT_NOTICES: NoticeConfig = { enabled: false, homework: true, fees: true, reports: true, classes: true, parents: true, feeDaysBefore: 3 };

export function normalizeNotices(v: unknown): NoticeConfig {
  const o = (v && typeof v === "object" ? v : {}) as Partial<Record<keyof NoticeConfig, unknown>>;
  const b = (k: keyof NoticeConfig) => (typeof o[k] === "boolean" ? (o[k] as boolean) : (DEFAULT_NOTICES[k] as boolean));
  const days = Math.round(Number(o.feeDaysBefore));
  return {
    enabled: b("enabled"),
    homework: b("homework"),
    fees: b("fees"),
    reports: b("reports"),
    classes: b("classes"),
    parents: b("parents"),
    feeDaysBefore: Number.isFinite(days) && days >= 1 && days <= 14 ? days : DEFAULT_NOTICES.feeDaysBefore,
  };
}

export async function getNoticeConfig(): Promise<NoticeConfig> {
  const { data } = await createAdminClient().from("site_settings").select("value").eq("key", "notices").maybeSingle();
  return normalizeNotices((data as { value?: unknown } | null)?.value);
}

export type Notice = {
  kind: NoticeKind;
  ref: string;
  /** Every task id this one email covers (late homework is grouped: one email per person per run). */
  refs?: string[];
  studentId: string;
  student: string;
  recipient: "student" | "parent";
  /** What the notice is about, for the admin's list (no addresses). */
  about: string;
  to: string | null;
  subject: string;
  text: string;
  html: string;
  /** About an ADSAT class: ADSAT's wording, links and sender name. */
  dsat?: boolean;
  /** Why it will not be sent, if it won't. */
  skip?: string;
};

const DAY = 86_400_000;
const vnDay = (t: number) => new Date(t + 7 * 3600_000).toISOString().slice(0, 10);
const first = (name: string) => name.trim().split(/\s+/).pop() || "there";
const LIMIT_PER_RUN = 60;

type Person = { id: string; full_name: string; status: string; is_test: boolean; parent_email: string | null; school?: string | null };

export function studentFooter() {
  const link = `${SITE}/student?tab=work#email-notices`;
  return {
    text: `\n\nYou get these short notices from your Aenglish account. To stop them, switch off "Email notices" here: ${link}`,
    html: `<p style="font-family:Arial,sans-serif;font-size:12px;color:#6b6880;max-width:560px;margin:12px auto 0;padding:0 24px">You get these short notices from your Aenglish account. <a href="${link}">Turn them off</a>.</p>`,
  };
}
export function parentFooter(token: string) {
  const link = `${SITE}/parent/${token}#email-notices`;
  return {
    text: `\n\nYou get these notices because the school added your email to this student's account. To stop them, open ${link} and switch off "Email notices".\nPhụ huynh nhận được email này vì nhà trường đã lưu email của phụ huynh trong tài khoản của con. Nếu không muốn nhận nữa, phụ huynh mở đường dẫn trên và tắt mục "Email nhắc".`,
    html: `<p style="font-family:Arial,sans-serif;font-size:12px;color:#6b6880;max-width:560px;margin:12px auto 0;padding:0 24px">You get these notices because the school added your email to this student's account. <a href="${link}">Stop these emails</a>.<br><span lang="vi">Phụ huynh nhận được email này vì nhà trường đã lưu email của phụ huynh trong tài khoản của con. <a href="${link}">Tắt các email này</a>.</span></p>`,
  };
}

function build(o: { title: string; lead: string; lines: string[]; button: [string, string]; /** The same notice in Vietnamese, below the English (every email to a parent). */ vi?: { title: string; lead: string }; footer: { text: string; html: string } }) {
  const text = `${o.lead}\n\n${o.vi ? `${o.vi.lead}\n\n` : ""}${o.lines.join("\n")}\n\n${o.button[0]}: ${o.button[1]}${o.footer.text}`;
  const html = layout(o.title, `<p>${esc(o.lead)}</p>${o.vi ? `<div lang="vi" style="border-top:1px solid #d6d3c4;margin-top:16px;padding-top:4px"><p style="font-weight:bold;font-size:17px;margin:12px 0 0">${esc(o.vi.title)}</p><p>${esc(o.vi.lead)}</p></div>` : ""}${o.lines.length ? `<p>${o.lines.map(esc).join("<br>")}</p>` : ""}`, o.button) + o.footer.html;
  return { text, html };
}

/** Subject line for a parent: English, then Vietnamese. */
const bi = (en: string, vi: string) => `${en} | ${vi}`;

/** Everything that would be sent now, with the reason for any that won't be. Reads only. */
export async function collectNotices(cfg: NoticeConfig, now = Date.now()): Promise<{ items: Notice[]; error?: string }> {
  const db = createAdminClient();
  const today = vnDay(now);

  // Without migration 024 the log can't stop repeats, so nothing is collected.
  const logCheck = await db.from("notify_log").select("kind, ref, student_id, recipient").gte("created_at", new Date(now - 60 * DAY).toISOString()).limit(5000);
  if (logCheck.error) return { items: [], error: "Email notices need database update 024 first." };
  const done = new Set(((logCheck.data ?? []) as { kind: string; ref: string; student_id: string; recipient: string }[]).map((r) => `${r.kind}|${r.ref}|${r.student_id}|${r.recipient}`));

  type Raw = { kind: NoticeKind; ref: string; sid: string; about: string; detail: Record<string, string>; dsat: boolean };
  const raw: Raw[] = [];
  const { data: courses } = await db.from("classes").select("*").limit(5000);
  const dsatClass = new Set(((courses ?? []) as { id: string; course?: string | null; course_request?: string | null }[]).filter((c) => isDsat(c.course) || (!c.course && isDsat(c.course_request))).map((c) => c.id));

  // 1) Late homework: due in the last 7 days, not handed in.
  if (cfg.homework) {
    const { data: tasks } = await db
      .from("assignments")
      .select("id, title, class_id, due_at, ielts_item, instructions")
      .lt("due_at", new Date(now).toISOString())
      .gt("due_at", new Date(now - 7 * DAY).toISOString())
      .limit(500);
    // The Before class and Extra practice sheets set with a timetable are extra work: no "late" email to the family for them.
    const ts = ((tasks ?? []) as { id: string; title: string; class_id: string; due_at: string; ielts_item: string | null; instructions: string | null }[]).filter((t) => !(isPlanTask(t.instructions) && /-(prep|extra)$/.test(t.ielts_item ?? "")));
    if (ts.length) {
      const classIds = [...new Set(ts.map((t) => t.class_id))];
      const [{ data: members }, { data: subs }, { data: classes }] = await Promise.all([
        db.from("class_members").select("class_id, student_id").in("class_id", classIds),
        db.from("submissions").select("assignment_id, student_id").in("assignment_id", ts.map((t) => t.id)),
        db.from("classes").select("id, name").in("id", classIds),
      ]);
      const handed = new Set(((subs ?? []) as { assignment_id: string; student_id: string }[]).map((s) => `${s.assignment_id}|${s.student_id}`));
      const className = new Map(((classes ?? []) as { id: string; name: string }[]).map((c) => [c.id, c.name]));
      for (const t of ts) {
        for (const m of ((members ?? []) as { class_id: string; student_id: string }[]).filter((x) => x.class_id === t.class_id)) {
          if (handed.has(`${t.id}|${m.student_id}`)) continue;
          raw.push({ kind: "homework_late", dsat: dsatClass.has(t.class_id), ref: t.id, sid: m.student_id, about: t.title, detail: { title: t.title, due: dmy(vnDay(Date.parse(t.due_at))), cls: className.get(t.class_id) ?? "your class", link: `${SITE}/student/assignments/${t.id}` } });
        }
      }
    }
  }

  // 2) Fees: due within the next few days, or overdue by up to 14 days, and not fully paid.
  if (cfg.fees) {
    const { data: bills } = await db
      .from("fee_records")
      .select("*")
      .eq("status", "due")
      .gte("due_date", vnDay(now - 14 * DAY))
      .lte("due_date", vnDay(now + cfg.feeDaysBefore * DAY))
      .limit(500);
    const bs = (bills ?? []) as Bill[];
    if (bs.length) {
      const { data: pays } = await db.from("fee_payments").select("id, fee_id, amount, paid_on, method, note").in("fee_id", bs.map((b) => b.id));
      for (const b of bs) {
        const left = owed(b, (pays ?? []) as Payment[]);
        if (left <= 0 || !b.due_date) continue;
        // A teacher reminded them by hand in the last 3 days: don't add another email.
        if (b.reminded_at && Date.parse(b.reminded_at) > now - 3 * DAY) continue;
        const late = b.due_date < today;
        raw.push({ kind: late ? "fee_late" : "fee_soon", dsat: dsatClass.has(b.class_id ?? ""), ref: b.id, sid: b.student_id, about: `${b.period}: ${vnd(left)}`, detail: { period: b.period, left: vnd(left), due: dmy(b.due_date) } });
      }
    }
  }

  // 3) A monthly report the teacher wrote but has not emailed, unchanged for two days (the parent page shows it then).
  if (cfg.reports) {
    const { data: reps } = await db
      .from("parent_reports")
      .select("id, student_id, period, body, sent_at, updated_at")
      .is("sent_at", null)
      .lt("updated_at", new Date(now - 2 * DAY).toISOString())
      .gt("updated_at", new Date(now - 14 * DAY).toISOString())
      .limit(300);
    for (const r of (reps ?? []) as { id: string; student_id: string; period: string; body: string }[]) {
      if (!r.body.trim()) continue;
      raw.push({ kind: "report_new", dsat: false, ref: r.id, sid: r.student_id, about: `Report for ${r.period}`, detail: { period: r.period } });
    }
  }

  // 4) Lessons starting soon: from now to 3 hours ahead; the evening run also covers the next morning up to 10 AM.
  if (cfg.classes) {
    const vnHour = new Date(now + 7 * 3600_000).getUTCHours();
    const tomorrow10 = Date.parse(`${vnDay(now + DAY)}T10:00:00+07:00`);
    const until = vnHour >= 18 ? Math.max(now + 3 * 3600_000, tomorrow10) : now + 3 * 3600_000;
    const { data: lessons } = await db
      .from("class_sessions")
      .select("id, class_id, starts_at, topic")
      .gt("starts_at", new Date(now + 10 * 60_000).toISOString())
      .lte("starts_at", new Date(until).toISOString())
      .limit(200);
    const ls = (lessons ?? []) as { id: string; class_id: string; starts_at: string; topic: string | null }[];
    if (ls.length) {
      const classIds = [...new Set(ls.map((l) => l.class_id))];
      const [{ data: members }, { data: classes }] = await Promise.all([
        db.from("class_members").select("class_id, student_id").in("class_id", classIds),
        db.from("classes").select("id, name").in("id", classIds),
      ]);
      const className = new Map(((classes ?? []) as { id: string; name: string }[]).map((c) => [c.id, c.name]));
      for (const l of ls) {
        const t = Date.parse(l.starts_at);
        const clock = new Date(t + 7 * 3600_000).toISOString().slice(11, 16);
        const when = vnDay(t) === today ? `today at ${clock}` : `tomorrow at ${clock}`;
        for (const m of ((members ?? []) as { class_id: string; student_id: string }[]).filter((x) => x.class_id === l.class_id)) {
          raw.push({ kind: "class_soon", dsat: dsatClass.has(l.class_id), ref: l.id, sid: m.student_id, about: `${className.get(l.class_id) ?? "Class"} ${when}`, detail: { cls: className.get(l.class_id) ?? "your class", when, topic: l.topic ?? "", link: `${SITE}/lesson/${l.id}` } });
        }
      }
    }
  }

  if (!raw.length) return { items: [] };

  const ids = [...new Set(raw.map((r) => r.sid))];
  const [{ data: people, error: pErr }, { data: prefs, error: prefErr }, { data: links }, emails] = await Promise.all([
    db.from("profiles").select("*").in("id", ids).eq("role", "student"),
    db.from("email_prefs").select("student_id, notices, parent_notices").in("student_id", ids),
    db.from("parent_links").select("student_id, token").in("student_id", ids),
    loadContactEmails(ids),
  ]);
  if (pErr || prefErr) return { items: [], error: "Email notices need database update 024 first." };
  const who = new Map(((people ?? []) as Person[]).map((p) => [p.id, p]));
  const pref = new Map(((prefs ?? []) as { student_id: string; notices: boolean; parent_notices: boolean }[]).map((p) => [p.student_id, p]));
  const token = new Map(((links ?? []) as { student_id: string; token: string }[]).map((l) => [l.student_id, l.token]));

  const items: Notice[] = [];
  for (const r of raw) {
    const p = who.get(r.sid);
    if (!p) continue; // not a student any more
    const name = p.full_name || "the student";
    const pr = pref.get(r.sid);
    const tok = token.get(r.sid);
    const recipients: ("student" | "parent")[] = r.kind === "report_new" ? ["parent"] : r.kind === "class_soon" ? ["student"] : ["student", "parent"];
    for (const rc of recipients) {
      if (done.has(`${r.kind}|${r.ref}|${r.sid}|${rc}`)) continue;
      const base = { kind: r.kind, ref: r.ref, studentId: r.sid, student: name, recipient: rc, about: r.about, dsat: r.dsat || (r.kind === "report_new" && p.school === "adsat") };
      let skip: string | undefined;
      const to = rc === "student" ? (emails.get(r.sid)?.email ?? null) : (p.parent_email ?? null);
      if (p.is_test) skip = "test account";
      else if (p.status !== "active") skip = "account not approved yet";
      else if (rc === "parent" && !cfg.parents) skip = "parent emails are off";
      else if (rc === "parent" && !to) skip = "no parent email";
      else if (rc === "parent" && !tok) skip = "no parent link yet (needed for the stop link)";
      else if (rc === "parent" && pr && pr.parent_notices === false) skip = "parent turned them off";
      else if (rc === "student" && !to) skip = "no email address";
      else if (rc === "student" && pr && pr.notices === false) skip = "student turned them off";
      // Parent copies of late homework only if the parent has a page to look at.
      const footer = rc === "student" ? studentFooter() : parentFooter(tok ?? "");
      const dsat = r.dsat || (r.kind === "report_new" && p.school === "adsat");
      const m = dsat ? adsatNotice(r.kind, rc, name, r.detail, tok) : noticeMessage(r.kind, rc, name, r.detail, footer, tok);
      items.push({ ...base, to, ...m, skip, detail: r.detail, tok } as Notice & { detail: Record<string, string>; tok?: string });
    }
  }
  return { items: groupHomework(items as (Notice & { detail: Record<string, string>; tok?: string })[]) };
}

/** Several late tasks for one person become ONE email that lists them all, so nobody gets a pile of emails. */
function groupHomework(items: (Notice & { detail: Record<string, string>; tok?: string })[]): Notice[] {
  const out: Notice[] = [];
  const groups = new Map<string, (Notice & { detail: Record<string, string>; tok?: string })[]>();
  for (const n of items) {
    if (n.kind !== "homework_late" || n.skip) {
      out.push(strip(n));
      continue;
    }
    const k = `${n.studentId}|${n.recipient}|${n.dsat ? "adsat" : ""}`;
    groups.set(k, [...(groups.get(k) ?? []), n]);
  }
  for (const g of groups.values()) {
    if (g.length === 1) {
      out.push({ ...strip(g[0]), refs: [g[0].ref] });
      continue;
    }
    const n = g[0];
    const footer = n.recipient === "student" ? studentFooter() : parentFooter(n.tok ?? "");
    const m = n.dsat ? adsatLateList(n.recipient, n.student, g.map((x) => `${x.detail.title} (${x.detail.cls}, ${n.recipient === "parent" ? "hạn · due" : "hạn"} ${x.detail.due})`), n.tok) : lateListMessage(n.recipient, n.student, g.map((x) => `${x.detail.title} (${x.detail.cls}, ${n.recipient === "parent" ? "due · hạn" : "due"} ${x.detail.due})`), footer, n.tok);
    out.push({ ...strip(n), ...m, about: `${g.length} ${n.dsat ? "bài" : "tasks"}`, refs: g.map((x) => x.ref) });
  }
  return out;
}
function strip(n: Notice & { detail?: unknown; tok?: unknown }): Notice {
  const { detail: _d, tok: _t, ...rest } = n;
  void _d;
  void _t;
  return rest;
}

export function lateListMessage(rc: "student" | "parent", name: string, lines: string[], footer: { text: string; html: string }, tok?: string) {
  const f = first(name);
  const parentPage = tok ? `${SITE}/parent/${tok}` : SITE;
  const title = `${lines.length} homework tasks not handed in yet`;
  if (rc === "parent") {
    const vi = { title: `Con còn ${lines.length} bài tập chưa nộp`, lead: `Kính gửi phụ huynh, Aenglish xin nhắn một tin ngắn. ${name} còn ${lines.length} bài tập đã đến hạn mà chưa nộp. Danh sách bài ở ngay bên dưới.` };
    const b = build({ title, lead: `Hello, this is a short note from Aenglish. ${name} has ${lines.length} tasks that were due and have not been handed in yet. They are listed below.`, vi, lines, button: [`See ${f}'s progress · Xem kết quả học tập`, parentPage], footer });
    return { subject: bi(title, vi.title), ...b };
  }
  const b = build({ title, lead: `Hi ${f}, these tasks were due and we haven't got them yet. It's not too late: hand them in and your teacher will still mark them.`, lines, button: ["Open my tasks", `${SITE}/student?tab=work`], footer });
  return { subject: title, ...b };
}

export function noticeMessage(kind: NoticeKind, rc: "student" | "parent", name: string, d: Record<string, string>, footer: { text: string; html: string }, tok?: string) {
  const f = first(name);
  const parentPage = tok ? `${SITE}/parent/${tok}` : SITE;
  if (kind === "homework_late") {
    const title = `Homework not handed in yet: ${d.title}`;
    if (rc === "parent") {
      const vi = { title: `Con chưa nộp bài tập: ${d.title}`, lead: `Kính gửi phụ huynh, Aenglish xin nhắn một tin ngắn. Bài tập của ${name} ở lớp ${d.cls} có hạn nộp ngày ${d.due} và đến nay con chưa nộp.` };
      const b = build({ title, lead: `Hello, this is a short note from Aenglish. ${name}'s task for ${d.cls} was due on ${d.due} and has not been handed in yet.`, vi, lines: [d.title], button: [`See ${f}'s progress · Xem kết quả học tập`, parentPage], footer });
      return { subject: bi("Homework not handed in yet", vi.title), ...b };
    }
    const b = build({ title, lead: `Hi ${f}, your task for ${d.cls} was due on ${d.due} and we haven't got it yet. It's not too late: hand it in today and your teacher will still mark it.`, lines: [d.title], button: ["Open the task", d.link], footer });
    return { subject: title, ...b };
  }
  if (kind === "fee_soon" || kind === "fee_late") {
    const late = kind === "fee_late";
    const title = late ? `Fee overdue: ${d.period}` : `Fee due on ${d.due}: ${d.period}`;
    if (rc === "parent") {
      const p = viPeriod(d.period);
      const left = d.left.replace(/,/g, ".").replace(/đ$/, " đ");
      const vi = {
        title: late ? `Học phí quá hạn: ${p}` : `Học phí đến hạn ngày ${d.due}: ${p}`,
        lead: late
          ? `Kính gửi phụ huynh, Aenglish xin nhắn một tin ngắn. Học phí của ${name} (${p}) có hạn đóng ngày ${d.due}, hiện còn ${left} chưa đóng. Nếu gia đình đã đóng, xin trả lời email này để nhà trường cập nhật.`
          : `Kính gửi phụ huynh, Aenglish xin nhắc nhẹ: học phí của ${name} (${p}) đến hạn vào ngày ${d.due}, hiện còn ${left} chưa đóng.`,
      };
      const lead = late
        ? `Hello, this is a short note from Aenglish. The fee for ${name} (${d.period}) was due on ${d.due}, and ${d.left} is still to pay. If you have already paid, please reply so we can update it.`
        : `Hello, this is a short reminder from Aenglish. The fee for ${name} (${d.period}) is due on ${d.due}, and ${d.left} is still to pay.`;
      return { subject: bi(title, vi.title), ...build({ title, lead, vi, lines: [], button: ["See the fees · Xem học phí", `${parentPage}#fees`], footer }) };
    }
    const lead = late
      ? `Hi ${f}, the fee for ${d.period} was due on ${d.due}. ${d.left} is still to pay. If you have already paid, please tell your teacher so we can update it.`
      : `Hi ${f}, a quick reminder: the fee for ${d.period} is due on ${d.due}. ${d.left} is still to pay.`;
    return { subject: title, ...build({ title, lead, lines: [], button: ["See my fees", `${SITE}/student#fees`], footer }) };
  }
  if (kind === "class_soon") {
    const title = `Your ${d.cls} lesson starts ${d.when}`;
    const b = build({
      title,
      lead: `Hi ${f}, your ${d.cls} lesson starts ${d.when} (Vietnam time). Open the lesson page a few minutes before: the "Join class" button opens 15 minutes before the start and marks you present.`,
      lines: d.topic ? [`Topic: ${d.topic}`] : [],
      button: ["Open the lesson page", d.link],
      footer,
    });
    return { subject: title, ...b };
  }
  const title = `New monthly report for ${name}`;
  const vi = { title: `Báo cáo tháng mới của ${name}`, lead: `Kính gửi phụ huynh, giáo viên của ${name} đã viết báo cáo ${viPeriod(d.period)}. Phụ huynh có thể đọc báo cáo, cùng điểm số và bài tập trong tháng, trên trang riêng của gia đình.` };
  const b = build({ title, lead: `Hello, ${name}'s teacher has written the monthly report for ${monthName(d.period)}. You can read it, with the month's scores and homework, on your private page.`, vi, lines: [], button: ["Read the report · Đọc báo cáo", parentPage], footer });
  return { subject: bi(title, vi.title), ...b };
}

/** Send what is due now (at most LIMIT_PER_RUN) and log each one so it is never sent twice. */
export async function runNotices(opts: { force?: boolean } = {}): Promise<{ sent: number; skipped: number; failed: number; error?: string }> {
  const cfg = await getNoticeConfig();
  if (!cfg.enabled && !opts.force) return { sent: 0, skipped: 0, failed: 0, error: "Email notices are switched off." };
  const { items, error } = await collectNotices(cfg);
  if (error) return { sent: 0, skipped: 0, failed: 0, error };
  const db = createAdminClient();
  let sent = 0;
  let skipped = 0;
  let failed = 0;
  for (const n of items) {
    if (sent + failed >= LIMIT_PER_RUN) break;
    let status: "sent" | "skipped" | "failed" = "skipped";
    let note = n.skip ?? null;
    if (!n.skip) {
      if (DEMO || !mailReady()) note = DEMO ? "demo mode: not sent" : "email is not set up on the server";
      else {
        const r = await sendMail(n.to!, n.subject, n.text, n.html, approvalEmail() || undefined, n.dsat ? BRAND : undefined);
        status = r.sent ? "sent" : "failed";
        note = r.sent ? null : String(r.reason ?? "could not send").slice(0, 300);
      }
    }
    // Skipped notices are logged too, so a student who turned them off is not looked at every hour.
    // Exception: "no email" / "no parent link" may change later, so those stay unlogged and are tried again.
    const retryLater = !!n.skip && /no email|no parent|not approved/.test(n.skip);
    if (status === "sent" || status === "failed" || (!retryLater && !DEMO && mailReady())) {
      for (const ref of n.refs ?? [n.ref]) {
        const { error: logErr } = await db.from("notify_log").insert({ kind: n.kind, ref, student_id: n.studentId, recipient: n.recipient, status, note });
        if (logErr && !/duplicate|unique/i.test(logErr.message)) console.error("[notices] log:", logErr.message);
      }
    }
    if (status === "sent") sent++;
    else if (status === "failed") failed++;
    else skipped++;
  }
  return { sent, skipped, failed };
}

let started = false;
/** Once an hour, between 8 AM and 8 PM Vietnam time, send what is due (only when the admin has switched notices on). */
export function startNoticeSchedule() {
  if (started || DEMO || process.env.NOTICES_DISABLED === "1") return;
  started = true;
  const tick = async () => {
    try {
      const hour = new Date(Date.now() + 7 * 3600_000).getUTCHours();
      if (hour < 8 || hour >= 20) return;
      const r = await runNotices();
      if (r.sent || r.failed) console.log(`[notices] sent ${r.sent}, failed ${r.failed}, skipped ${r.skipped}`);
    } catch (e) {
      console.error("[notices]", e instanceof Error ? e.message : e);
    }
  };
  setTimeout(() => void tick(), 10 * 60_000).unref?.();
  setInterval(() => void tick(), 3600_000).unref?.();
}

/** One example of every notice, for "Send a test to me" (sample names and numbers, nothing real). */
export function sampleNotices(): { subject: string; text: string; html: string }[] {
  const sf = studentFooter();
  const pf = parentFooter("sample-link");
  const name = "Minh Anh Nguyen";
  return [
    noticeMessage("homework_late", "student", name, { title: "Writing Task 1: the bar chart", due: "15/12/2026", cls: "Class B1", link: `${SITE}/student` }, sf),
    noticeMessage("homework_late", "parent", name, { title: "Writing Task 1: the bar chart", due: "15/12/2026", cls: "Class B1", link: `${SITE}/student` }, pf, "sample-link"),
    lateListMessage("student", name, ["Writing Task 1: the bar chart (Class B1, due 15/12/2026)", "Unit 4 homework (Class B1, due 16/12/2026)"], sf),
    noticeMessage("fee_soon", "student", name, { period: "January 2027", left: "2,100,000đ", due: "05/01/2027" }, sf),
    noticeMessage("fee_late", "parent", name, { period: "December 2026", left: "1,000,000đ", due: "10/12/2026" }, pf, "sample-link"),
    noticeMessage("report_new", "parent", name, { period: "2026-12" }, pf, "sample-link"),
    noticeMessage("class_soon", "student", name, { cls: "Class B1", when: "today at 18:30", topic: "Unit 5: describing trends", link: `${SITE}/student` }, sf),
  ];
}

/** The same for ADSAT classes. */
export function sampleAdsatNotices(): { subject: string; text: string; html: string }[] {
  const name = "Nguyễn Minh Anh", hw = { title: "Tuần 3 · Math: Phương trình bậc hai", due: "15/12/2026", cls: "Basic 1450" };
  return [
    adsatNotice("homework_late", "student", name, hw),
    adsatLateList("parent", name, ["Tuần 3 · Math (Basic 1450, hạn 15/12/2026)", "Mock test 2 (Basic 1450, hạn 16/12/2026)"], "sample-link"),
    adsatNotice("fee_soon", "parent", name, { period: "January 2027", left: "2,100,000đ", due: "05/01/2027" }, "sample-link"),
    adsatNotice("class_soon", "student", name, { cls: "Basic 1450", when: "today at 18:30", topic: "Transitions", link: `${SITE}/lesson/sample` }),
  ];
}
