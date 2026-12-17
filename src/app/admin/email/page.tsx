import Link from "next/link";
import StoryEmailComposer, { type LessonOption } from "@/components/admin/StoryEmailComposer";
import { requireRole } from "@/lib/auth";
import { publishedPosts } from "@/lib/content/cache";
import { DEMO } from "@/lib/demo/mode";
import { fmtDate, fmtDay } from "@/lib/format";
import { mailReady } from "@/lib/mail";
import { storyAudience } from "@/lib/story-email-people";
import { contactEmailFor } from "@/lib/contact-email";

export const metadata = { title: "Weekly email" };

type Sent = { id: string; slug: string; title: string; recipients: number; sent_at: string };

/** The weekly story email: the admin generates, edits, previews and sends it by hand. */
export default async function WeeklyEmail() {
  const { supabase, user } = await requireRole("admin");
  const [posts, audience, { data: hist, error: histError }, myEmail] = await Promise.all([
    publishedPosts(),
    storyAudience(),
    supabase.from("story_emails").select("id, slug, title, recipients, sent_at").order("sent_at", { ascending: false }).limit(30),
    contactEmailFor(user.id),
  ]);
  const lessons: LessonOption[] = posts
    .filter((p) => p.kind === "news")
    .sort((a, b) => Date.parse(b.published_at ?? b.created_at) - Date.parse(a.published_at ?? a.created_at))
    .slice(0, 80)
    .map((p) => ({ slug: p.slug, title: p.title, level: p.level, date: fmtDay(p.published_at ?? p.created_at) }));
  const history = (hist ?? []) as Sent[];
  const sentBefore: Record<string, string[]> = {};
  for (const h of history) (sentBefore[h.slug] ??= []).push(fmtDay(h.sent_at));
  const mail = DEMO || mailReady();
  const count = audience.recipients.length;

  return (
    <>
      <div>
        <p className="eyebrow">Weekly email</p>
        <h1 className="h1 mt-2">This week&apos;s story, by email</h1>
        <p className="mt-2 max-w-2xl text-mute">
          Choose a lesson, let the AI write a short email (the story&apos;s hook, 3 key words, a question and links to the lesson and the{" "}
          <Link href="/word-game" className="font-bold text-brand-700 underline" target="_blank">Word of the Week</Link>), change what you like and send it. Only students who turned it on get it, each in their own email. Nothing is sent until you press Send.
        </p>
      </div>

      <section className="grid gap-3 sm:grid-cols-3">
        {(
          [
            ["Turned it on", audience.optedIn, "Active students who asked for the email", "bg-lime-100"],
            ["Will get it", count, "Turned on and have an email for tasks and messages", "bg-sky-100"],
            ["No email yet", audience.noEmail, "Turned on but have no email: they can add one in My account", "bg-butter-100"],
          ] as const
        ).map(([label, n, help, bg]) => (
          <div key={label} className={`rounded-2xl border border-line p-4 ${bg}`}>
            <p className="text-sm font-bold text-mute">{label}</p>
            <p className="font-display text-3xl font-bold">{n}</p>
            <p className="text-xs text-mute">{help}</p>
          </div>
        ))}
      </section>
      {!audience.ready && <p className="rounded-xl bg-rose-100 p-3 text-sm font-semibold">{audience.error}</p>}

      <section className="card space-y-4">
        {lessons.length ? (
          <StoryEmailComposer lessons={lessons} count={count} mail={mail} sentBefore={sentBefore} myEmail={myEmail ?? ""} />
        ) : (
          <p className="text-mute">There are no published News Lessons yet.</p>
        )}
      </section>

      <section className="card">
        <h2 className="h2">Sent so far</h2>
        {histError ? (
          <p className="mt-2 text-sm text-mute">The history shows after supabase/migrations/010-engagement.sql is run in Supabase.</p>
        ) : history.length ? (
          <ul className="mt-3 divide-y divide-line">
            {history.map((h) => (
              <li key={h.id} className="flex flex-wrap items-center justify-between gap-3 py-2.5">
                <div className="min-w-0">
                  <Link href={`/library/${h.slug}`} target="_blank" className="font-semibold hover:text-brand-600">{h.title || h.slug}</Link>
                  <p className="text-xs text-mute">{fmtDate(h.sent_at)}</p>
                </div>
                <span className="badge bg-paper-2 text-ink">{h.recipients ? `${h.recipients} student${h.recipients === 1 ? "" : "s"}` : "sending…"}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-sm text-mute">No weekly emails sent yet.</p>
        )}
      </section>
    </>
  );
}
