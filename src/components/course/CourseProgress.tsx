"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { hasLoginCookie } from "@/components/progress/LessonProgress";

type Row = { slug: string; score: number; total: number; done_parts: number; all_parts: number };

/** "7 of 12 units done (14 in C2) · test 82%" on a course page, with the certificate link once it is earned. */
export default function CourseProgress({ level, unitSlugs, testSlug, pass }: { level: string; unitSlugs: string[]; testSlug: string; pass: number }) {
  const [rows, setRows] = useState<Map<string, Row> | null>(null);
  useEffect(() => {
    if (!hasLoginCookie()) return;
    let live = true;
    fetch("/api/progress?list=1", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => live && setRows(new Map(((d.results ?? []) as Row[]).map((r) => [r.slug, r]))))
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);
  if (!rows) return null;
  const done = unitSlugs.filter((s) => {
    const r = rows.get(s);
    return !!r && r.all_parts > 0 && r.done_parts >= r.all_parts;
  }).length;
  const t = rows.get(testSlug);
  const pct = t && t.total ? Math.round((t.score / t.total) * 100) : null;
  if (!done && pct === null) return null;
  const earned = done === unitSlugs.length && pct !== null && pct >= pass;
  return (
    <div className="mt-4 rounded-2xl border-2 border-ink bg-white p-4" data-course-progress>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-bold">
          My progress: {done} of {unitSlugs.length} units done · End-of-course test: {pct === null ? "not taken yet" : `${pct}%`}
        </p>
        <Link href={`/course/${level.toLowerCase()}/certificate`} className={earned ? "btn btn-accent" : "btn-ghost"}>
          {earned ? "Get my certificate" : "Certificate: what is left"}
        </Link>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-paper-2" aria-hidden="true">
        <div className="h-full bg-lime-400" style={{ width: `${Math.round((done / unitSlugs.length) * 100)}%` }} />
      </div>
    </div>
  );
}
