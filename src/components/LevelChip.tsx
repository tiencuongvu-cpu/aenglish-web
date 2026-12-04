import { levelColor } from "@/lib/format";

export default function LevelChip({ level, className = "" }: { level: string; className?: string }) {
  const c = levelColor(level);
  return (
    <span className={`chip ${className}`}>
      <span className={`h-2 w-2 rounded-full ${c.solid}`} aria-hidden="true" />
      {level}
    </span>
  );
}
