import Link from "next/link";
import { requireRole } from "@/lib/auth";
import { loadReviewQueue } from "@/lib/review-queue";
import { KIND_LABEL, postDate } from "@/lib/posts";
import { firstName, initials, relTime } from "@/lib/format";
import { setPublished, setTeacherStatus } from "./actions";
import HowToUse from "@/components/HowToUse";
import PointsBoardCard from "@/components/points/PointsBoardCard";
import ActionForm from "@/components/ActionForm";

export const metadata = { title: "Overview" };

type Person = { id: string; full_name: string; bio: string | null; status: string; created_at: string };

export default async function AdminHome() {
  const { supabase, profile, user } = await requireRole("admin");
  const [toCheck, newRegs] = await Promise.all([
    loadReviewQueue(supabase, user.id, 100).then((x) => x.length),
    supabase.from("messages").select("id", { count: "exact", head: true }).eq("topic", "course").eq("status", "new").then((r) => (r.error ? 0 : (r.count ?? 0))),
  ]);
  const [{ count: waitingStudents }, { data: pendingT }, { count: studentCount }, { count: teacherCount }, { count: classCount }, { count: liveCount }, { data: drafts }, { data: msgs }] = await Promise.all([
    supabase.from("profiles").select("id", { count: "exact", head: true }).eq("role", "student").eq("status", "pending"),
    supabase.from("profiles").select("id, full_name, bio, status, created_at").eq("role", "teacher").eq("status", "pending").order("created_at", { ascending: false }),
    supabase.from("profiles").select("id", { count: "exact", head: true }).eq("role", "student").eq("status", "active").eq("is_test", false),
    supabase.from("profiles").select("id", { count: "exact", head: true }).eq("role", "teacher").eq("status", "active").eq("is_test", false),
    supabase.from("classes").select("id", { count: "exact", head: true }),
    supabase.from("posts").select("id", { count: "exact", head: true }).eq("published", true),
    supabase.from("posts").select("id, kind, title, slug, created_at, published_at, profiles(full_name)").eq("published", false).order("created_at", { ascending: false }).limit(6),
    supabase.from("messages").select("id, name, topic, body, created_at").eq("handled", false).order("created_at", { ascending: false }).limit(4),
  ]);
  const pending = (pendingT ?? []) as Person[];
  const first = firstName(profile.full_name);

  const stats: [string, number, string, string][] = [
    ["Students", studentCount ?? 0, "bg-lime-100", "/admin/people?role=student"],
    ["Teachers", teacherCount ?? 0, "bg-lilac-100", "/admin/people?role=teacher"],
    ["Classes", classCount ?? 0, "bg-sky-100", "/admin/classes"],
    ["Posts on the website", liveCount ?? 0, "bg-white", "/admin/posts?status=live"],
    ["Drafts to review", drafts?.length ?? 0, drafts?.length ? "bg-butter-300" : "bg-white", "/admin/posts?status=draft"],
    ["New messages", msgs?.length ?? 0, msgs?.length ? "bg-rose-100" : "bg-white", "/admin/messages"],
  ];

  const quick: [string, string, string][] = [
    ["/admin/posts/generate", "Make a lesson with AI", "✨"],
    ["/admin/posts/new?kind=news", "Write a news lesson", "📰"],
    ["/admin/posts/new?kind=shoutout", "Add a Hall of Fame note", "⭐"],
    ["/admin/posts/new?kind=blog", "Write a study tip", "💡"],
    ["/admin/site#home", "Change the home page text", "✏️"],
    ["/admin/site#word", "Change the word of the week", "🔤"],
    ["/admin/progress", "See who studied this week", "📈"],
    ["/admin/game", "Check the Pig Talk board", "🐷"],
  ];

  return (
    <>
      <div>
        <p className="eyebrow">Aenglish admin</p>
        <h1 className="h1 mt-2">Hello, {first || "admin"}!</h1>
        <p className="mt-2 text-mute">Here is what needs you today. Use the menu to change anything on the website.</p>
      </div>

      <HowToUse role="admin" />

      {(waitingStudents ?? 0) > 0 && (
        <Link href="/admin/people#waiting-students" className="card-pop flex flex-wrap items-center justify-between gap-3 bg-butter-300 transition hover:-translate-y-0.5">
          <span className="font-display text-2xl font-bold">
            {waitingStudents} new {waitingStudents === 1 ? "student is" : "students are"} waiting for your approval
          </span>
          <span className="btn btn-white">Review now →</span>
        </Link>
      )}

      {newRegs > 0 && (
        <Link href="/admin/registrations" className="card-pop flex flex-wrap items-center justify-between gap-3 bg-tang-100 transition hover:-translate-y-0.5" data-registrations-banner>
          <span className="font-display text-2xl font-bold">{newRegs} new course {newRegs === 1 ? "registration" : "registrations"}</span>
          <span className="btn btn-white">Place in a class →</span>
        </Link>
      )}
      {toCheck > 0 && (
        <Link href="/teacher/review" className="card-pop flex flex-wrap items-center justify-between gap-3 bg-sky-100 transition hover:-translate-y-0.5" data-review-banner>
          <span className="font-display text-xl font-bold">{toCheck} AI {toCheck === 1 ? "mark needs" : "marks need"} a teacher&apos;s check</span>
          <span className="btn btn-white">Check now →</span>
        </Link>
      )}

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        {stats.map(([label, n, bg, href]) => (
          <Link key={label} href={href} className={`rounded-3xl border border-line p-4 transition hover:-translate-y-0.5 ${bg}`}>
            <p className="text-xs font-bold text-mute">{label}</p>
            <p className="mt-1 font-display text-4xl font-bold">{n}</p>
          </Link>
        ))}
      </div>

      <section className="card space-y-4">
        <h2 className="h2 text-2xl">Quick actions</h2>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {quick.map(([href, label, icon]) => (
            <Link key={href} href={href} className="flex items-center gap-3 rounded-2xl border border-line bg-paper px-4 py-3 font-bold transition hover:bg-lime-300">
              <span className="text-xl" aria-hidden="true">{icon}</span> {label}
            </Link>
          ))}
        </div>
      </section>

      <div className="grid gap-8 xl:grid-cols-2">
        <section className="card-pop space-y-4">
          <h2 className="h2 text-2xl">Teacher applications</h2>
          {pending.length === 0 && <p className="text-mute">No applications waiting.</p>}
          {pending.map((t) => (
            <div key={t.id} className="rounded-2xl border border-line bg-paper p-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-lilac-300 text-sm font-extrabold">{initials(t.full_name)}</span>
                <div>
                  <p className="font-bold">{t.full_name || "(no name)"}</p>
                  <p className="text-xs text-mute">Applied {relTime(t.created_at)}</p>
                </div>
              </div>
              <p className="mt-3 text-sm leading-6 whitespace-pre-wrap">{t.bio || "No introduction."}</p>
              <div className="mt-4 flex gap-2">
                <ActionForm action={setTeacherStatus.bind(null, t.id, "active")}><button className="btn btn-lime min-h-9 px-4">Approve</button></ActionForm>
                <ActionForm action={setTeacherStatus.bind(null, t.id, "rejected")}><button className="btn-soft">Decline</button></ActionForm>
              </div>
            </div>
          ))}
        </section>

        <section className="card space-y-3">
          <div className="flex items-center justify-between gap-3">
            <h2 className="h2 text-2xl">Drafts to review</h2>
            <Link href="/admin/posts?status=draft" className="btn-soft">All drafts →</Link>
          </div>
          <ul className="divide-y divide-line">
            {(drafts ?? []).map((p) => (
              <li key={p.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="font-semibold">{p.title}</p>
                  <p className="text-xs text-mute">
                    {KIND_LABEL[p.kind as keyof typeof KIND_LABEL] ?? p.kind} · {(p.profiles as unknown as { full_name: string } | null)?.full_name ?? "—"} · {postDate(p)}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Link href={`/admin/posts/${p.id}`} className="btn-soft">Edit</Link>
                  <ActionForm action={setPublished.bind(null, p.id, true)}><button className="btn min-h-9 px-4">Publish</button></ActionForm>
                </div>
              </li>
            ))}
            {!drafts?.length && <li className="py-3 text-mute">Nothing to review.</li>}
          </ul>
        </section>
      </div>

      <section className="card space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="h2 text-2xl">New messages</h2>
          <Link href="/admin/messages" className="btn-soft">Open inbox →</Link>
        </div>
        <ul className="divide-y divide-line">
          {(msgs ?? []).map((m) => (
            <li key={m.id} className="py-3">
              <p className="font-semibold">{m.name} <span className="text-xs font-normal text-mute">· {relTime(m.created_at)}</span></p>
              <p className="line-clamp-1 text-sm text-mute">{m.body}</p>
            </li>
          ))}
          {!msgs?.length && <li className="py-3 text-mute">No new messages.</li>}
        </ul>
      </section>
      <PointsBoardCard />
    </>
  );
}
