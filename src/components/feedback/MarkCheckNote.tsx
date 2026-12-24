import type { MarkCheck } from "@/lib/ai/examiner";

/** How sure the mark is: how many AI examiners marked it, and whether a teacher should check it. */
export default function MarkCheckNote({ check, teacher, className = "" }: { check?: MarkCheck; teacher?: boolean; className?: string }) {
  if (!check?.marks?.length) return null;
  const n = check.marks.length;
  const list = check.marks.map((m) => m.overall.toFixed(1));
  const bands = list.length > 2 ? `${list.slice(0, -1).join(", ")} and ${list[list.length - 1]}` : list.join(" and ");
  const limited = check.caps && Object.keys(check.caps).length ? (check.capWhy ? ` The recording's timing (${check.capWhy}) kept Fluency down.` : " The number of language errors kept one band down.") : "";
  const leaned = teacher && check.lean && Object.values(check.lean).some((x) => x > 0) ? " One examiner usually marks a little high, so its marks were adjusted before combining." : "";
  if (check.review)
    return (
      <p className={`rounded-2xl border-2 border-ink bg-rose-100 p-3 text-sm font-semibold ${className}`}>
        {teacher ? "Please check this mark: " : "Teacher check suggested: "}the AI examiners marked this answer differently (Band {bands}). {check.third ? "The band shown is the middle one of the three." : "The band shown is between their marks."}
        {teacher ? " You can add your own comments below." : " Ask your teacher to look at it."}
      </p>
    );
  return (
    <p className={`text-xs font-semibold text-mute ${className}`}>
      {n === 1
        ? "Marked by one AI examiner (the others were busy)."
        : check.third
          ? `The first two AI examiners disagreed, so a third marked it too (Band ${bands}). The band shown is the middle one.`
          : `Marked by two AI examiners separately (Band ${bands})${check.agreed ? ", and they agreed." : "."}`}
      {limited}
      {leaned}
    </p>
  );
}
