/** Signature element: one fresh colour per CEFR level (A2, B1, B2, C1). */
export default function LevelStrip({ className = "" }: { className?: string }) {
  return (
    <div className={`level-strip ${className}`} aria-hidden="true">
      <span className="bg-lv-a2" />
      <span className="bg-lv-b1" />
      <span className="bg-lv-b2" />
      <span className="bg-lv-c1" />
    </div>
  );
}
