import { fmtDate } from "@/lib/format";
import { PracticeFeedbackForm } from "@/components/teacher/PracticeFeedback";

/**
 * Teacher feedback on a student's own practice attempt. The student reads it; their teacher (or the
 * admin) writes it here. Nothing shows to the student until a teacher has written something.
 */
export default function PracticeTeacherFeedback({
  kind,
  id,
  text,
  at,
  mine,
  teacher,
  owner,
}: {
  kind: "writing" | "speaking";
  id: string;
  text: string | null | undefined;
  at: string | null | undefined;
  mine: boolean;
  teacher: boolean;
  owner: string;
}) {
  if (teacher && !mine) return <PracticeFeedbackForm kind={kind} id={id} initial={text ?? ""} student={owner} />;
  if (!text) return null;
  return (
    <section className="rounded-3xl border-2 border-ink bg-butter-100 p-6" id="teacher-feedback" data-practice-feedback>
      <p className="font-hand text-2xl text-tang-600">From your teacher</p>
      <h2 className="font-display text-2xl font-bold">Your teacher&apos;s feedback</h2>
      {at && <p className="text-xs font-semibold text-mute">{fmtDate(at)}</p>}
      <p className="mt-3 text-[17px] leading-8 whitespace-pre-wrap">{text}</p>
    </section>
  );
}
