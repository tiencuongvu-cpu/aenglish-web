"use client";

/** Opens the browser's print window (where "Save as PDF" is one of the printers). */
export default function PrintButton({ className = "btn", children = "Print / Save as PDF" }: { className?: string; children?: React.ReactNode }) {
  return (
    <button type="button" className={className} onClick={() => window.print()} data-print-button>
      {children}
    </button>
  );
}
