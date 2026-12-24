import { levelColor } from "@/lib/format";

/** The Academic IELTS courses use level codes I5, I7, I8 and Grade 10 Entrance English G9; show their names instead. */
const IELTS_NAME: Record<string, string> = { I5: "IELTS Band 5–7", I7: "IELTS Band 7–8", I8: "IELTS Band 8+", G9: "Grade 10 Entrance" };

export default function LevelChip({ level, className = "" }: { level: string; className?: string }) {
  const c = levelColor(level);
  return (
    <span className={`chip ${className}`}>
      <span className={`h-2 w-2 rounded-full ${c.solid}`} aria-hidden="true" />
      {IELTS_NAME[level.toUpperCase()] ?? level}
    </span>
  );
}
