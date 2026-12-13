"use client";

import { useEffect, useState } from "react";
import { hasLoginCookie } from "./LessonProgress";

type Row = { slug: string; score: number; total: number; done_parts: number; all_parts: number };
let list: Promise<Map<string, Row>> | null = null;

/** One request per page, however many cards ask. Visitors without a login cookie send none. */
function myResults() {
  if (!list)
    list = !hasLoginCookie()
      ? Promise.resolve(new Map())
      : fetch("/api/progress?list=1", { cache: "no-store" })
          .then((r) => r.json())
          .then((d) => new Map(((d.results ?? []) as Row[]).map((r) => [r.slug, r])))
          .catch(() => new Map());
  return list;
}

/** "✓ Done 90%" or "Started" on a lesson card, for the signed-in student. */
export default function DoneBadge({ slug }: { slug: string }) {
  const [row, setRow] = useState<Row | null>(null);
  useEffect(() => {
    let live = true;
    myResults().then((m) => live && setRow(m.get(slug) ?? null));
    return () => {
      live = false;
    };
  }, [slug]);
  if (!row) return null;
  const done = row.all_parts > 0 && row.done_parts >= row.all_parts;
  const p = row.total ? Math.round((row.score / row.total) * 100) : 0;
  return (
    <span className={`badge ${done ? "bg-lime-300" : "bg-butter-300"} text-ink`} title={`Best score ${row.score}/${row.total}`} data-done-badge>
      {done ? `✓ Done · ${p}%` : `Started · ${row.done_parts}/${row.all_parts}`}
    </span>
  );
}
