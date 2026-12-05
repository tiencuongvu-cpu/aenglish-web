/** Shown for a moment while a page is loading. */
export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center" role="status" aria-live="polite">
      <div className="flex items-center gap-2">
        {["bg-brand-600", "bg-tang-500", "bg-lime-300"].map((c, i) => (
          <span key={c} className={`h-3.5 w-3.5 animate-bounce rounded-full border-2 border-ink ${c}`} style={{ animationDelay: `${i * 120}ms` }} />
        ))}
        <span className="sr-only">Loading…</span>
      </div>
    </div>
  );
}
