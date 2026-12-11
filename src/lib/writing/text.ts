import type { Visual } from "./types";

const fmt = (n: number) => (Number.isInteger(n) ? n.toLocaleString("en-GB") : n.toLocaleString("en-GB", { maximumFractionDigits: 2 }));

/** The visual as plain text, so the AI marker can check the learner's figures. */
export function visualAsText(v: Visual): string {
  switch (v.kind) {
    case "line":
      return `LINE GRAPH "${v.title}" (unit: ${v.unit}). X axis: ${v.x.join(", ")}.\n${v.series.map((s) => `- ${s.name}: ${s.values.map(fmt).join(", ")}`).join("\n")}`;
    case "bar":
      return `BAR CHART "${v.title}" (unit: ${v.unit}). Categories: ${v.categories.join(", ")}.\n${v.series.map((s) => `- ${s.name}: ${s.values.map(fmt).join(", ")}`).join("\n")}`;
    case "pie":
      return `PIE CHART(S) "${v.title}" (percentages).\n${v.pies.map((p) => `- ${p.label}: ${p.slices.map((s) => `${s.name} ${fmt(s.value)}%`).join(", ")}`).join("\n")}`;
    case "table":
      return `TABLE "${v.title}".\n${v.columns.join(" | ")}\n${v.rows.map((r) => r.join(" | ")).join("\n")}${v.note ? `\nNote: ${v.note}` : ""}`;
    case "process":
      return `PROCESS DIAGRAM "${v.title}"${v.cycle ? " (a cycle)" : ""}.\n${v.steps.map((s, i) => `${i + 1}. ${s.label}${s.note ? ` – ${s.note}` : ""}`).join("\n")}`;
    case "map":
      return `MAPS "${v.title}" (grid 100 wide x 70 high, north at the top, x grows to the east, y grows to the south).\n${v.maps
        .map((m) => `${m.label}:\n${m.features.filter((f) => f.label).map((f) => `- ${f.label} (${f.type}) at x ${f.x}-${f.x + f.w}, y ${f.y}-${f.y + f.h}`).join("\n")}`)
        .join("\n")}`;
  }
}
