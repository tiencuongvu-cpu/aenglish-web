/** A Task 1 drawing as plain text, so the saved prompt and the marker still have every figure and stage. */
import type { Visual } from "./types";

export function visualText(v: Visual): string {
  switch (v.kind) {
    case "line":
      return [`${v.title} (line graph, ${v.unit})`, ...v.series.map((s) => `${s.name}: ${s.values.map((n, i) => `${v.x[i]} ${n}`).join(", ")}`)].join("\n");
    case "bar":
      return [`${v.title} (bar chart, ${v.unit})`, ...v.categories.map((c, i) => `${c}: ${v.series.map((s) => `${v.series.length > 1 ? s.name + " " : ""}${s.values[i]}`).join(", ")}`)].join("\n");
    case "pie":
      return [`${v.title} (pie charts, %)`, ...v.pies.map((p) => `${p.label}: ${p.slices.map((s) => `${s.name} ${s.value}%`).join(", ")}`)].join("\n");
    case "table":
      return [`${v.title} (table)`, v.columns.join(" | "), ...v.rows.map((r) => r.join(" | "))].join("\n");
    case "process":
      return [
        `${v.title} (process diagram${v.cycle ? ", a cycle" : ""})`,
        ...v.steps.map((s, i) => `${i + 1}. ${s.label}${s.note ? `: ${s.note}` : ""}${s.alt ? ` / also from the stage before: ${s.alt.label}${s.alt.note ? `: ${s.alt.note}` : ""}` : ""}`),
        ...(v.loop ? [`Stage ${v.loop.from} sends items back to stage ${v.loop.to}${v.loop.label ? ` (${v.loop.label})` : ""}.`] : []),
      ].join("\n");
    case "map":
      return [`${v.title} (maps)`, ...v.maps.map((m) => `${m.label}: ${m.features.filter((f) => f.label).map((f) => f.label).join(", ")}`)].join("\n");
  }
}
