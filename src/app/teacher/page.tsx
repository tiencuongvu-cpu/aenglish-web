import Link from "next/link";
import AppHeader from "@/components/AppHeader";
import EmailReminderCard from "@/components/EmailReminderCard";
import { requireRole } from "@/lib/auth";
import { loadReviewQueue } from "@/lib/review-queue";
import { firstName, levelColor, LEVELS, relTime, SKILL_COLOR, SKILL_LABEL } from "@/lib/format";
import { createClass } from "./actions";
import HowToUse from "@/components/HowToUse";
import PointsBoardCard from "@/components/points/PointsBoardCard";
import ActionForm from "@/components/ActionForm";

export const metadata = { title: "My classes" };

type Queue = {
  id: string;
  submitted_at: string;
  assignment_id: string;
  profiles: { full_name: string } | null;
  assignments: { title: string; skill: string; class_id: string } | null;
};

export default async function TeacherHome() {
  const { supabase, profile, user } = await requireRole("teacher");
  const toCheck = (await loadReviewQueue(supabase, user.id, 100)).length;
  const [{ data: classes }, { data: queue, count: toMark }, { data: assignments }, { data: subs }, { data: me }, { data: coRows }] = await Promise.all([
    supabase
      .from("classes")
      .select("id, name, level, description, join_code, class_members(count), assignments(count)")
      .order("created_at", { ascending: false }),
    supabase
      .from("submissions")
      .select("id, submitted_at, assignment_id, profiles(full_name), assignments(title, skill, class_id)", { count: "exact" })
      .is("graded_at", null)
      .order("submitted_at", { ascending: true })
      .limit(8),
    supabase.from("assignments").select("id, class_id, due_at"),
    supabase.from("submissions").select("assignment_id"),
    supabase.from("profiles").select("can_create_classes").eq("id", profile.id).maybeSingle(),
    supabase.from("class_teachers").select("class_id, role").eq("teacher_id", profile.id),
  ]);
  // Classes the admin added this teacher to (not their own): show how they help there.
  const coRole = new Map((coRows ?? []).map((r) => [r.class_id as string, r.role as "full" | "marking"]));
  const canCreate = profile.role === "admin" || (me as { can_create_classes?: boolean } | null)?.can_create_classes !== false;

  const list = classes ?? [];
  const students = list.reduce((t, c) => t + (c.class_members?.[0]?.count ?? 0), 0);
  const className = new Map(list.map((c) => [c.id, c.name]));

  // Completion: handed-in tasks / (tasks already due × students), per class
  const subCount = new Map<string, number>();
  for (const s of subs ?? []) subCount.set(s.assignment_id, (subCount.get(s.assignment_id) ?? 0) + 1);
  const completion = new Map<string, number | null>();
  for (const c of list) {
    const due = (assignments ?? []).filter((a) => a.class_id === c.id && a.due_at && new Date(a.due_at).getTime() < Date.now());
    const n = c.class_members?.[0]?.count ?? 0;
    const handed = due.reduce((t, a) => t + (subCount.get(a.id) ?? 0), 0);
    completion.set(c.id, due.length && n ? Math.round((handed / (due.length * n)) * 100) : null);
  }

  return (
    <>
      <AppHeader name={profile.full_name} role={profile.role} />
      <main className="container-x space-y-8 py-8 sm:py-10">
        <EmailReminderCard />
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-hand text-2xl text-tang-600">Hello, {firstName(profile.full_name)}!</p>
            <h1 className="h1">My classes</h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/teacher/fees" className="btn-ghost">💵 Fees</Link>
            <Link href="/teacher/posts" className="btn-ghost">✍️ Write a post or shout-out</Link>
            {canCreate && <a href="#new-class" className="btn">+ New class</a>}
          </div>
        </div>

        <HowToUse role="teacher" />

        {toCheck > 0 && (
          <Link href="/teacher/review" className="card-pop flex flex-wrap items-center justify-between gap-3 bg-butter-300 transition hover:-translate-y-0.5" data-review-banner>
            <span className="font-display text-xl font-bold">{toCheck} AI {toCheck === 1 ? "mark needs" : "marks need"} your check: the two AI examiners disagreed</span>
            <span className="btn btn-white">Check now →</span>
          </Link>
        )}

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            ["Classes", list.length, "bg-sky-100"],
            ["Students", students, "bg-lime-100"],
            ["Waiting for marking", toMark ?? 0, toMark ? "bg-tang-100" : "bg-white"],
            ["Tasks set", assignments?.length ?? 0, "bg-lilac-100"],
          ].map(([label, n, bg]) => (
            <div key={label as string} className={`rounded-3xl border border-line p-5 ${bg}`}>
              <p className="text-sm font-bold text-mute">{label}</p>
              <p className="mt-1 font-display text-4xl font-bold">{n}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr] [&>*]:min-w-0">
          <section className="scroll-mt-24 space-y-4" id="classes">
            <h2 className="h2 text-2xl">Your classes</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {list.map((c) => {
                const col = levelColor(c.level);
                const pct = completion.get(c.id);
                return (
                  <Link key={c.id} href={`/teacher/classes/${c.id}`} className="group overflow-hidden rounded-3xl border border-line bg-white transition hover:-translate-y-0.5 ">
                    <div className={`flex items-center justify-between border-b border-line px-5 py-3 text-white ${col.solid}`}>
                      <span className="font-display text-2xl font-bold">{c.level}</span>
                      <span className="rounded-lg bg-white/90 px-2 py-0.5 font-mono text-sm font-bold tracking-widest text-ink">{c.join_code}</span>
                    </div>
                    <div className="p-5">
                      <p className="font-display text-xl font-bold group-hover:text-brand-700">{c.name}</p>
                      {coRole.has(c.id) && (
                        <span className={`badge mt-1 ${coRole.get(c.id) === "marking" ? "bg-butter-100" : "bg-sky-100"}`} data-co-teacher>
                          {coRole.get(c.id) === "marking" ? "You help with marking" : "You co-teach this class"}
                        </span>
                      )}
                      {c.description && <p className="mt-1 line-clamp-2 text-sm text-mute">{c.description}</p>}
                      <p className="mt-4 text-sm font-semibold">
                        {c.class_members?.[0]?.count ?? 0} students · {c.assignments?.[0]?.count ?? 0} tasks
                      </p>
                      <div className="mt-2 flex items-center gap-2 text-xs font-bold text-mute">
                        <span className="h-2.5 flex-1 overflow-hidden rounded-full bg-paper-2">
                          <span className={`block h-full ${col.solid}`} style={{ width: `${pct ?? 0}%` }} />
                        </span>
                        {pct == null ? "No tasks due yet" : `${pct}% handed in`}
                      </div>
                    </div>
                  </Link>
                );
              })}
              {!list.length && <p className="card text-mute sm:col-span-2">{canCreate ? "No classes yet. Create your first class below." : "No classes yet. The admin will add you to a class."}</p>}
            </div>
          </section>

          <section className="card-pop h-fit">
            <div className="flex items-center justify-between">
              <h2 className="h2">Needs marking</h2>
              <span className="badge bg-tang-500 text-ink">{toMark ?? 0}</span>
            </div>
            <ul className="mt-4 space-y-2">
              {((queue ?? []) as unknown as Queue[]).map((q) => (
                <li key={q.id}>
                  <Link href={`/teacher/assignments/${q.assignment_id}`} className="flex items-center gap-3 rounded-2xl bg-paper p-3 transition hover:bg-paper-2">
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[11px] font-extrabold ${SKILL_COLOR[q.assignments?.skill ?? "writing"][1]}`}>
                      {SKILL_LABEL[q.assignments?.skill ?? "writing"].slice(0, 2).toUpperCase()}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-bold">{q.profiles?.full_name}</span>
                      <span className="block truncate text-xs text-mute">{q.assignments?.title} · {className.get(q.assignments?.class_id ?? "")}</span>
                    </span>
                    <span className="text-xs font-semibold whitespace-nowrap text-mute">{relTime(q.submitted_at)}</span>
                  </Link>
                </li>
              ))}
              {!queue?.length && <li className="rounded-2xl bg-lime-100 p-3 text-sm font-semibold">All marked. Nice work! 🎉</li>}
            </ul>
          </section>
        </div>

        {canCreate && <ActionForm id="new-class" action={createClass} className="card grid scroll-mt-24 gap-4 sm:grid-cols-4 sm:items-end">
          <h2 className="h2 sm:col-span-4">Create a new class</h2>
          <div className="sm:col-span-2">
            <label className="label" htmlFor="name">Class name</label>
            <input className="input" id="name" name="name" placeholder="e.g. IELTS B2 · Cohort 2" required />
          </div>
          <div>
            <label className="label" htmlFor="level">CEFR level</label>
            <select className="input" id="level" name="level" defaultValue="B1">
              {LEVELS.map((l) => (
                <option key={l}>{l}</option>
              ))}
            </select>
          </div>
          <button className="btn">Create class</button>
          <div className="sm:col-span-4">
            <label className="label" htmlFor="description">Description (optional)</label>
            <input className="input" id="description" name="description" placeholder="Schedule, goals of the course…" />
          </div>
        </ActionForm>}
      <PointsBoardCard />
      </main>
    </>
  );
}
