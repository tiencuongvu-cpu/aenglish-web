import { fmtDate } from "@/lib/format";
import { PracticeFeedbackForm } from "@/components/teacher/PracticeFeedback";
import { TeacherScoresForm } from "@/components/teacher/TeacherScoresForm";

export type TeacherScores = {
  /** False until database update 024 adds the columns: then the band boxes stay hidden. */
  enabled: boolean;
  criteria: { key: string; label: string }[];
  value: Record<string, number> | null;
  at: string | null | undefined;
  ai: Record<string, number | null>;
  aiOverall: number | null;
};

/**
 * Teacher feedback on a student's own practice attempt. The student reads it; their teacher (or the
 * admin) writes it here. Nothing shows to the student until a teacher has written something.
 * Round 3: the teacher can also give their own band per criterion, shown above the AI estimate.
 */
export default function PracticeTeacherFeedback({
  kind,
  id,
  text,
  at,
  mine,
  teacher,
  owner,
  scores,
}: {
  kind: "writing" | "speaking";
  id: string;
  text: string | null | undefined;
  at: string | null | undefined;
  mine: boolean;
  teacher: boolean;
  owner: string;
  scores?: TeacherScores;
}) {
  if (teacher && !mine)
    return (
      <div className="space-y-4">
        {scores?.enabled && <TeacherScoresForm kind={kind} id={id} criteria={scores.criteria} initial={scores.value} ai={scores.ai} />}
        <PracticeFeedbackForm kind={kind} id={id} initial={text ?? ""} student={owner} />
      </div>
    );
  const bands = scores?.enabled ? scores.value : null;
  if (!text && !bands) return null;
  return (
    <section className="rounded-3xl border-2 border-ink bg-butter-100 p-6" id="teacher-feedback" data-practice-feedback>
      <p className="font-hand text-2xl text-tang-600">From your teacher</p>
      <h2 className="font-display text-2xl font-bold">Your teacher&apos;s feedback</h2>
      {(at || scores?.at) && <p className="text-xs font-semibold text-mute">{fmtDate((at ?? scores?.at) as string)}</p>}
      {bands && scores && (
        <div className="mt-4 rounded-2xl border-2 border-ink bg-white p-4" data-teacher-bands>
          <p className="font-bold">
            Marked by your teacher: <span className="text-2xl text-brand-700">Band {bands.overall}</span>
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {scores.criteria.map((c) => (
              <div key={c.key} className="rounded-xl bg-paper p-2 text-center">
                <p className="text-xs font-semibold text-mute">{c.label}</p>
                <p className="text-xl font-bold">{bands[c.key]}</p>
                <p className="text-xs text-mute">AI: {scores.ai[c.key] ?? "–"}</p>
              </div>
            ))}
          </div>
          <p className="mt-2 text-xs text-mute">
            Your teacher&apos;s bands come first. The AI estimate{scores.aiOverall != null ? ` (Band ${scores.aiOverall})` : ""} stays below as a second opinion.
          </p>
        </div>
      )}
      {text && <p className="mt-3 text-[17px] leading-8 whitespace-pre-wrap">{text}</p>}
    </section>
  );
}
