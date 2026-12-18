import Link from "next/link";
import ConfirmButton from "@/components/ConfirmButton";
import { requireRole } from "@/lib/auth";
import { fmtDate } from "@/lib/format";
import { schoolReport } from "@/lib/school-report";
import { setTeacherStatus } from "../actions";
import { setCanCreateClasses } from "../teacher-actions";
import ActionForm from "@/components/ActionForm";
import AddTeacherForm from "@/components/admin/AddTeacherForm";
import { loadDirectory } from "@/lib/directory";
import { vnd } from "@/lib/fees";

export const metadata = { title: "Teachers" };

const STATUS: Record<string, [string, string]> = {
  active: ["Active", "bg-lime-100"],
  pending: ["Waiting for approval", "bg-butter-100"],
  rejected: ["Stopped", "bg-rose-100"],
};

/** The admin's teacher management: who teaches what, how much they set and mark, and what they may do. */
export default async function TeachersPage() {
  const { supabase, profile } = await requireRole("admin");
  const [{ teachers }, dir] = await Promise.all([schoolReport(supabase), loadDirectory(supabase)]);
  const extra = new Map(dir.teachers.map((t) => [t.id, t]));
  const waiting = teachers.filter((t) => t.status === "pending").length;
  const seen = (iso: string | null | undefined) => {
    if (!iso) return "Never signed in";
    const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
    return days <= 0 ? "Signed in today" : days === 1 ? "Signed in yesterday" : `Signed in ${days} days ago`;
  };

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Teachers</p>
          <h1 className="h1 mt-2">Teachers</h1>
          <p className="mt-2 max-w-2xl text-mute">Each teacher sees only the classes you give them. Give a class on the Classes page: as a lead teacher (a class can have several) or as a teaching assistant. You are in the pool too: add yourself to a class you teach and it appears under Classes I teach. New teachers sign up at /teach and wait here for your approval.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/admin/classes#new-class" className="btn">+ Open a class for a teacher</Link>
          <a href="#add-teacher" className="btn-ghost">+ Add a teacher</a>
          <Link href="/admin/directory?tab=teachers" className="btn-ghost">⬇ List and Excel</Link>
          <Link href="/admin/report" className="btn-ghost">📋 Report on all classes</Link>
        </div>
      </div>

      {waiting > 0 && (
        <Link href="/admin/people#waiting-teachers" className="card-pop block bg-butter-100 font-bold hover:opacity-90">
          ⏳ {waiting} teacher {waiting === 1 ? "application is" : "applications are"} waiting for your approval: open them →
        </Link>
      )}

      <div className="space-y-4">
        {teachers.map((t) => {
          const [label, bg] = STATUS[t.status] ?? [t.status, "bg-white"];
          const me = t.id === profile.id;
          return (
            <section key={t.id} className="card space-y-3" data-teacher-row>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display text-xl font-bold">{t.name || "(no name)"}</h2>
                    <span className={`badge ${bg}`}>{label}</span>
                    {t.role === "admin" && <span className="badge bg-ink text-paper">Admin</span>}
                    {t.isTest && <span className="badge bg-butter-100">Test</span>}
                  </div>
                  <p className="mt-1 text-sm text-mute">Joined {fmtDate(t.joined)}</p>
                </div>
                <Link href={`/admin/people/${t.id}`} className="btn-soft">Profile</Link>
              </div>
              <p className="text-xs text-mute">{extra.get(t.id)?.email || "no email"} · {seen(extra.get(t.id)?.lastActive)}</p>
              <dl className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-3 lg:grid-cols-6">
                {[
                  ["Students", t.students],
                  ["Sessions taught", extra.get(t.id)?.sessionsTaught ?? 0],
                  ["Tasks set (30 days)", t.tasks30],
                  ["Marked (30 days)", t.marked30],
                  ["Waiting for marking", t.toMark],
                  ["Pay still to give", extra.get(t.id)?.payDue ? vnd(extra.get(t.id)!.payDue) : "–"],
                ].map(([k, v]) => (
                  <div key={k as string} className="rounded-2xl bg-paper p-2.5">
                    <dt className="text-xs font-bold text-mute">{k}</dt>
                    <dd className={`font-bold ${k === "Waiting for marking" && Number(v) > 0 ? "text-rose-500" : ""}`}>{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="text-sm">
                <b>First lead teacher of:</b>{" "}
                {t.main.length ? t.main.map((c, i) => (<span key={c.id}>{i ? ", " : ""}<Link href={`/teacher/classes/${c.id}`} className="text-brand-700 underline">{c.name}</Link></span>)) : <span className="text-mute">no class yet</span>}
                {t.co.length > 0 && (
                  <>
                    <br />
                    <b>Also teaches in:</b>{" "}
                    {t.co.map((c, i) => (<span key={c.id}>{i ? ", " : ""}<Link href={`/teacher/classes/${c.id}`} className="text-brand-700 underline">{c.name}</Link> ({c.role === "marking" ? "teaching assistant" : "lead teacher"})</span>))}
                  </>
                )}
              </p>
              {t.role === "teacher" && !me && (
                <div className="flex flex-wrap items-center gap-2 border-t border-line pt-3">
                  <ActionForm action={setCanCreateClasses.bind(null, t.id, !t.canCreate)}>
                    <button className="btn-soft" data-can-create={t.canCreate ? "on" : "off"}>
                      {t.canCreate ? "✓ May open own classes (switch off)" : "✗ Only classes you give (allow own classes)"}
                    </button>
                  </ActionForm>
                  {t.status === "pending" && (
                    <ActionForm action={setTeacherStatus.bind(null, t.id, "active")}>
                      <button className="btn">Approve</button>
                    </ActionForm>
                  )}
                  {t.status === "active" && (
                    <ActionForm action={setTeacherStatus.bind(null, t.id, "rejected")}>
                      <ConfirmButton className="btn-soft" message="Stop this teacher? They can't sign in to their classes until you allow them again. Their classes and students stay.">Stop access</ConfirmButton>
                    </ActionForm>
                  )}
                  {t.status === "rejected" && (
                    <ActionForm action={setTeacherStatus.bind(null, t.id, "active")}>
                      <button className="btn-soft">Allow again</button>
                    </ActionForm>
                  )}
                </div>
              )}
            </section>
          );
        })}
        {!teachers.length && <p className="card text-center text-mute">No teachers yet. Add one below, or share aenglish.online/teach so teachers can apply.</p>}
      </div>

      <AddTeacherForm />
    </>
  );
}
