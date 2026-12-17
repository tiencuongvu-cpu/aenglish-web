import type { MarkCheck } from "@/lib/ai/examiner";

/** How sure the mark is: one or two AI examiners, and whether a teacher should check it. */
export default function MarkCheckNote({ check, teacher, className = "" }: { check?: MarkCheck; teacher?: boolean; className?: string }) {
  if (!check?.marks?.length) return null;
  const two = check.marks.length > 1;
  const bands = check.marks.map((m) => m.overall.toFixed(1)).join(" and ");
  if (check.review)
    return (
      <p className={`rounded-2xl border-2 border-ink bg-rose-100 p-3 text-sm font-semibold ${className}`}>
        {teacher ? "Please check this mark: " : "Teacher check suggested: "}two AI examiners marked this answer differently (Band {bands}). The band shown is between their marks.
        {teacher ? " You can add your own comments below." : " Ask your teacher to look at it."}
      </p>
    );
  return (
    <p className={`text-xs font-semibold text-mute ${className}`}>
      {two ? `Marked by two AI examiners separately (Band ${bands})${check.agreed ? ", and they agreed." : "."}` : "Marked by one AI examiner (the second examiner was busy)."}
    </p>
  );
}
