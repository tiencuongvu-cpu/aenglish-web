import { deleteEmptyClass, deleteUnusedStudent } from "@/app/admin/cleanup-actions";
import CleanupButton from "@/components/admin/CleanupButton";
import { requireRole } from "@/lib/auth";
import { emptyClasses, unusedStudents, UNUSED_DAYS } from "@/lib/cleanup";
import { fmtDate } from "@/lib/format";

export const metadata = { title: "Clean up", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function CleanupPage() {
  await requireRole("admin");
  const [classes, students] = await Promise.all([emptyClasses(), unusedStudents()]);
  return (
    <>
      <div>
        <p className="eyebrow">Clean up</p>
        <h1 className="h1 mt-2">Empty classes and unused accounts</h1>
        <p className="mt-2 max-w-2xl text-sm text-mute">Only things with nothing in them are listed here. Every delete asks you first and checks again, and it can&apos;t be undone.</p>
      </div>

      <section className="card">
        <h2 className="h2">Empty classes ({classes.length})</h2>
        <p className="mt-1 text-sm text-mute">No students, no tasks and no files.</p>
        {classes.length ? (
          <ul className="mt-3 divide-y divide-line">
            {classes.map((c) => (
              <li key={c.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="font-bold">{c.name} <span className="badge bg-paper-2">{c.level}</span> {c.sameName > 0 && <span className="badge bg-butter-300">Same name as {c.sameName} other {c.sameName === 1 ? "class" : "classes"}</span>}</p>
                  <p className="text-sm text-mute">Code {c.join_code} · {c.teacher || "No teacher"} · made {fmtDate(c.created_at)}</p>
                </div>
                <CleanupButton run={deleteEmptyClass.bind(null, c.id)} confirmText={`Delete the empty class “${c.name}” (code ${c.join_code})? This can't be undone.`} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-sm">Nothing to clean. Every class has students, tasks or files.</p>
        )}
      </section>

      <section className="card">
        <h2 className="h2">Unused student accounts ({students.length})</h2>
        <p className="mt-1 text-sm text-mute">Made more than {UNUSED_DAYS} days ago, in no class, and with no work, lessons, words or level check. Test accounts and students waiting for approval are never listed.</p>
        {students.length ? (
          <ul className="mt-3 divide-y divide-line">
            {students.map((s) => (
              <li key={s.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="font-bold">{s.full_name || "(no name)"}{s.username && <span className="font-normal text-mute"> · @{s.username}</span>}</p>
                  <p className="text-sm text-mute">{s.status === "rejected" ? "Declined" : "Active"} · made {fmtDate(s.created_at)}</p>
                </div>
                <CleanupButton run={deleteUnusedStudent.bind(null, s.id)} confirmText={`Delete the account of ${s.full_name || s.username}? They will not be able to sign in again. This can't be undone.`} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-sm">Nothing to clean.</p>
        )}
      </section>
    </>
  );
}
