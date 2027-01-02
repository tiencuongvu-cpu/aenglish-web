import { courseOfLevel } from "@/lib/course/catalogue";
import ParentInfoLine from "@/components/student/ParentInfoLine";
import type { ParentFields } from "@/lib/parent-details";
import Link from "next/link";
import PlacementCard from "@/components/placement/PlacementCard";
import { placementsOf } from "@/lib/placement/store";
import { notFound } from "next/navigation";
import { PasswordForm, PersonForm } from "@/components/admin/PersonForms";
import ConfirmButton from "@/components/ConfirmButton";
import ContactEmailForm from "@/components/ContactEmailForm";
import { setStudentEmail } from "@/app/teacher/actions";
import { loadContactEmails } from "@/lib/contact-email";
import StudentApproval, { loadClassOptions } from "@/components/admin/StudentApproval";
import { createAdminClient } from "@/lib/supabase/server";
import { requireRole } from "@/lib/auth";
import { relTime } from "@/lib/format";
import { EMPTY_STATS, lastSeen, loadStudyStats } from "@/lib/progress/study";
import { deleteAccount } from "../../actions";
import ActionForm from "@/components/ActionForm";
import { findCv } from "@/lib/teacher-cv";
import { realAuthEmail } from "@/lib/school-accounts";

export const metadata = { title: "Person" };

export default async function PersonPage({ params }: { params: Promise<{ id: string }> }) {
  const { supabase, user } = await requireRole("admin");
  const { id } = await params;
  const { data: p } = await supabase.from("profiles").select("id, full_name, username, role, status, bio, created_at").eq("id", id).maybeSingle();
  const { data: pf } = await supabase.from("profiles").select("birth_date, parent_name, parent_email, parent_phone").eq("id", id).maybeSingle();
  const parentFields = (pf as ParentFields | null) ?? null;
  if (!p) notFound();
  const [{ data: memberships }, { data: teaches }, { data: pen }, { count: subs }, statsMap, { count: lessonCount }, levelRows] = await Promise.all([
    supabase.from("class_members").select("classes(id, name, course)").eq("student_id", id),
    supabase.from("classes").select("id, name").eq("teacher_id", id),
    supabase.from("pig_pens").select("pig_name, kg, talks").eq("student_id", id).maybeSingle(),
    supabase.from("submissions").select("id", { count: "exact", head: true }).eq("student_id", id),
    loadStudyStats(supabase, [id]),
    supabase.from("lesson_results").select("slug", { count: "exact", head: true }).eq("student_id", id),
    placementsOf(supabase, id, 10),
  ]);
  const stats = statsMap.get(id) ?? EMPTY_STATS;
  const placements = levelRows;
  const level = placements[0] ?? null;
  const classes = ((memberships ?? []) as unknown as { classes: { id: string; name: string; course?: string | null } | null }[]).map((m) => m.classes).filter(Boolean) as { id: string; name: string; course?: string | null }[];
  const own = id === user.id;
  const waiting = p.role === "student" && p.status !== "active";
  const cv = p.role === "teacher" ? await findCv(p.id) : null;
  const [classOptions, email, mail] = await Promise.all([
    waiting ? loadClassOptions(supabase) : Promise.resolve([]),
    createAdminClient().auth.admin.getUserById(id).then((r) => realAuthEmail(r.data?.user?.email)),
    loadContactEmails([id]).then((m) => m.get(id)),
  ]);

  return (
    <>
      <div>
        <Link href="/admin/people" className="text-sm font-bold text-mute hover:text-ink">← All people</Link>
        <h1 className="h1 mt-2">{p.full_name || "(no name)"}</h1>
        <p className="mt-1 text-mute">
          {p.username ? `Username: ${p.username} · ` : email ? `${email} · ` : ""}Joined {relTime(p.created_at)}
        </p>
        {p.role === "student" ? (
          <div className="mt-3 max-w-md">
            <ContactEmailForm
              action={setStudentEmail.bind(null, p.id)}
              id="person-email"
              label={mail?.email ? (mail.source === "signin" ? "✉️ Email for tasks (their sign-in email)" : "✉️ Email for tasks") : "✉️ Email for tasks: not set yet"}
              initial={mail?.email ?? ""}
              placeholder="e.g. name@gmail.com"
              compact
            />
          </div>
        ) : (
          <p className="mt-1 text-sm">✉️ Email for tasks: {mail?.email ? <b>{mail.email}</b> : <span className="text-rose-500">not set yet</span>}</p>
        )}
      </div>

      {waiting && (
        <section className="card-pop space-y-3 bg-butter-100">
          <h2 className="h2 text-2xl">{p.status === "rejected" ? "This sign-up was declined" : "Waiting for your approval"}</h2>
          <p className="text-sm text-ink-2">
            {p.status === "rejected"
              ? "You can still approve this student if you change your mind."
              : `${p.full_name || "This student"} signed up on the website and can't open the student area yet. Put them in a class, or make them a free learner (lessons, practice and games, no class).`}
          </p>
          <StudentApproval studentId={p.id} classes={classOptions} />
        </section>
      )}

      <div className="grid gap-8 xl:grid-cols-[1.4fr_1fr]">
        <section className="card space-y-4">
          <h2 className="h2 text-2xl">Details</h2>
          <PersonForm p={{ id: p.id, full_name: p.full_name, role: p.role, status: p.status, bio: p.bio ?? "" }} />
        </section>

        <div className="space-y-8">
          <section className="card space-y-3">
            <h2 className="h2 text-2xl">Activity</h2>
            <ul className="space-y-2 text-sm">
              {p.role === "student" && <li><b>Classes:</b> {classes.length ? classes.map((c) => (c.course && courseOfLevel(c.course) ? `${c.name} (${courseOfLevel(c.course)!.name})` : c.name)).join(", ") : p.status === "active" ? "none (free learner)" : "none yet"}</li>}
              {p.role === "student" && <li><b>Work handed in:</b> {subs ?? 0}</li>}
              {p.role === "student" && <li><ParentInfoLine fields={parentFields} /></li>}
              {p.role === "student" && (
                <li>
                  <b>Study:</b> {stats.streak ? `🔥 ${stats.streak}-day streak · ` : ""}last active {lastSeen(stats.lastDay)} · {lessonCount ?? 0} lesson{lessonCount === 1 ? "" : "s"} checked
                  {level ? "" : " · no level check yet"}
                  {p.status === "active" && (
                    <>
                      {" "}· <Link href={`/teacher/students/${p.id}`} className="text-brand-700 underline">full progress</Link>
                      {" "}· <Link href={`/teacher/students/${p.id}/work`} className="text-brand-700 underline">all work</Link>
                    </>
                  )}
                </li>
              )}
              {p.role === "teacher" && (
                <li>
                  <b>CV:</b>{" "}
                  {cv ? (
                    <>
                      <a href={`/admin/people/${p.id}/cv`} className="font-bold text-brand-700 underline">Download CV ({cv.ext.toUpperCase()}{cv.size ? `, ${Math.max(1, Math.round(cv.size / 1024))} KB` : ""})</a>
                      {cv.at ? <span className="text-mute"> · sent {relTime(cv.at)}</span> : null}
                    </>
                  ) : (
                    "not sent"
                  )}
                </li>
              )}
              {p.role !== "student" && (
                <li>
                  <b>Teaches:</b>{" "}
                  {(teaches ?? []).length ? (teaches ?? []).map((c, i) => (
                    <span key={c.id}>{i > 0 && ", "}<Link href={`/teacher/classes/${c.id}`} className="text-brand-700 underline">{c.name}</Link></span>
                  )) : "no classes"}
                </li>
              )}
              {pen && <li><b>Pig Talk:</b> {pen.pig_name}, {Number(pen.kg).toFixed(1)} kg after {pen.talks} answers · <Link href="/admin/game" className="text-brand-700 underline">manage</Link></li>}
            </ul>
          </section>

          {p.role === "student" && <PlacementCard rows={placements} who="staff" />}

          <section className="card space-y-3">
            <h2 className="h2 text-2xl">Password</h2>
            <p className="text-sm text-mute">Forgotten password? Set a new one here and tell the person.</p>
            <PasswordForm id={p.id} />
          </section>

          {!own && (
            <section className="card space-y-3 border-rose-500/40">
              <h2 className="h2 text-2xl">Delete account</h2>
              <p className="text-sm text-mute">Removes the account, their class places, handed-in work and pig. This can&apos;t be undone.</p>
              <ActionForm action={deleteAccount.bind(null, p.id)}>
                <ConfirmButton message={`Delete ${p.full_name}'s account and all their work for good?`}>Delete this account</ConfirmButton>
              </ActionForm>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
