/**
 * Writing Task 1 drawings for the course units: what the candidate sees in the real Academic IELTS test
 * (a chart, a table, a process diagram or maps), drawn from the same figures as the unit's data table.
 * The table stays in the unit data (for the teacher's book and screen readers); learners see the drawing.
 */
import type { MapFeature, Visual } from "@/lib/writing/types";
import type { CourseUnit } from "./types";

type Task = CourseUnit["writing"]["tasks"][number];
type Spec =
  | { k: "table" }
  | { k: "bar"; unit: string; horizontal?: boolean; skipLast?: boolean; cols?: number[]; transpose?: boolean }
  | { k: "line"; unit: string; across?: boolean }
  | { k: "pie"; cols: number[]; labels?: string[] }
  | { k: "list"; visuals: (t: NonNullable<Task["table"]>) => Visual[] }
  | { k: "fixed"; visuals: Visual[] };

const num = (s: string) => Number(String(s).replace(/[^0-9.\-]/g, "")) || 0;
const clean = (s: string) =>
  s
    .replace(/\s*\((practice data|bar chart data)\)/gi, "")
    .replace(/;\s*practice data\)/gi, ")")
    .replace(/,\s*practice data\)/gi, ")")
    .replace(/\s*\(practice data,\s*/gi, " (")
    .trim();

function fromTable(t: NonNullable<Task["table"]>, spec: Spec): Visual[] {
  const title = clean(t.caption);
  const head = t.head, rows = t.rows;
  switch (spec.k) {
    case "table":
      return [{ kind: "table", title, columns: head.map((h, i) => (i === 0 && !h ? "" : h)), rows }];
    case "bar": {
      const rs = spec.skipLast ? rows.slice(0, -1) : rows;
      const cols = spec.cols ?? head.map((_, i) => i).slice(1);
      if (spec.transpose)
        return [{ kind: "bar", title, unit: spec.unit, categories: cols.map((c) => head[c]), series: rs.map((r) => ({ name: r[0], values: cols.map((c) => num(r[c])) })) }];
      return [{ kind: "bar", title, unit: spec.unit, horizontal: spec.horizontal, categories: rs.map((r) => r[0]), series: cols.map((c) => ({ name: head[c], values: rs.map((r) => num(r[c])) })) }];
    }
    case "line":
      // across: years run across the head row; otherwise years run down the first column.
      return spec.across
        ? [{ kind: "line", title: head.some((h) => /forecast/i.test(h)) ? `${title.replace(/;\s*\d{4} and \d{4} are projections/i, "")} (* forecast)` : head.some((h) => /projected/i.test(h)) ? `${title.replace(/;\s*\d{4} and \d{4} are projections/i, "")} (* projected)` : title, unit: spec.unit, x: head.slice(1).map((h) => h.replace(/\s*\((forecast|projected)\)/, "*")), series: rows.map((r) => ({ name: r[0], values: r.slice(1).map(num) })) }]
        : [{ kind: "line", title, unit: spec.unit, x: rows.map((r) => r[0]), series: head.slice(1).map((h, i) => ({ name: h, values: rows.map((r) => num(r[i + 1])) })) }];
    case "pie":
      return [{ kind: "pie", title, pies: spec.cols.map((c, k) => ({ label: spec.labels?.[k] ?? head[c], slices: rows.map((r) => ({ name: r[0], value: num(r[c]) })) })) }];
    case "list":
      return spec.visuals(t);
    case "fixed":
      return spec.visuals;
  }
}

const b = (type: MapFeature["type"], x: number, y: number, w: number, h: number, label?: string): MapFeature => ({ type, x, y, w, h, label });

const SPECS: Record<string, Spec> = {
  "A2-04#0": { k: "table" },
  "B1-03#1": { k: "table" },
  "B1-05#1": { k: "bar", unit: "% of students", horizontal: true },
  "B1-07#1": {
    k: "fixed",
    visuals: [
      {
        kind: "process",
        title: "Turning market food waste into compost",
        steps: [
          { label: "Collection", note: "from markets every evening", icon: "bin" },
          { label: "Transport", note: "by truck to the compost centre", icon: "truck" },
          { label: "Sorting", note: "plastic and metal removed by hand", icon: "hand" },
          { label: "Shredding", note: "cut into small pieces by a machine", icon: "shredder" },
          { label: "Mixing", note: "mixed with rice husks", icon: "mixer" },
          { label: "Composting", note: "long piles, 8 weeks; turned every 3 days", icon: "heap" },
          { label: "Screening", note: "large pieces removed", icon: "sieve" },
          { label: "Bagging and sale", note: "20 kg bags sold to farmers", icon: "bag" },
        ],
      },
    ],
  },
  "B1-12#1": { k: "line", unit: "thousands" },
  "I5-01#1": { k: "table" },
  "I5-02#0": { k: "bar", unit: "minutes" },
  "I5-03#1": { k: "pie", cols: [1, 2] },
  "I5-04#0": { k: "line", unit: "thousands", across: true },
  "I5-05#0": {
    k: "fixed",
    visuals: [
      {
        kind: "process",
        title: "From household food waste to biogas and compost",
        steps: [
          { label: "Collection", note: "daily, in sealed green bins", icon: "bin" },
          { label: "Sorting", note: "plastic and metal removed by hand and with a magnet", icon: "magnet" },
          { label: "Shredding", note: "cut into small pieces", icon: "shredder" },
          { label: "Digestion", note: "sealed tank, 40°C, no air; bacteria break waste down (3 weeks)", icon: "tank" },
          {
            label: "Composting",
            note: "solid material dried, laid in open rows, turned weekly (6 weeks)",
            icon: "heap",
            alt: { label: "Biogas", note: "gas burned to generate electricity for the plant", icon: "bolt" },
          },
          { label: "Sale", note: "bagged and sold to local farmers", icon: "field" },
        ],
      },
    ],
  },
  "I5-06#1": { k: "bar", unit: "%" },
  "I5-07#0": { k: "pie", cols: [1, 2] },
  "I5-08#1": { k: "line", unit: "thousands" },
  "I5-09#1": { k: "bar", unit: "%" },
  "I5-10#1": { k: "table" },
  "I5-11#0": {
    k: "fixed",
    visuals: [
      {
        kind: "map",
        title: "Thạch Lâm village centre",
        maps: [
          {
            label: "2005",
            features: [
              b("field", 70, 6, 27, 46, "Rice fields"),
              b("building", 38, 5, 24, 11, "Communal house"),
              b("water", 34, 22, 32, 22, "Pond"),
              b("building", 43, 29, 14, 7, "Pavilion (damaged)"),
              b("building", 4, 18, 13, 8, "Houses"),
              b("building", 4, 31, 13, 8, "Houses"),
              b("building", 19, 24, 12, 8, "Houses"),
              b("building", 40, 48, 18, 6, "Market"),
              b("road", 0, 57, 100, 6, "Dirt road"),
            ],
          },
          {
            label: "2025",
            features: [
              b("car", 70, 6, 27, 20, "Car park"),
              b("building", 70, 29, 27, 17, "Puppet workshop"),
              b("building", 38, 5, 24, 11, "Communal house"),
              b("path", 30, 18, 40, 29),
              b("trees", 30, 18, 40, 4, "Footpath with trees"),
              b("trees", 30, 43, 40, 4),
              b("water", 34, 22, 32, 21, "Pond"),
              b("building", 43, 29, 14, 7, "Pavilion (restored)"),
              b("building", 4, 18, 13, 8, "Cafés"),
              b("building", 4, 31, 13, 8, "Houses"),
              b("building", 19, 24, 12, 8, "Craft shops"),
              b("building", 36, 48, 28, 7, "Visitor centre (2 floors)"),
              b("road", 0, 57, 100, 10, "Paved road"),
              b("area", 78, 51, 12, 5, "Bus stop"),
            ],
          },
        ],
      },
    ],
  },
  "I5-12#0": { k: "line", unit: "dollars per person", across: true },
  "I7-01#0": { k: "line", unit: "% aged 65+" },
  "I7-02#0": {
    k: "fixed",
    visuals: [
      {
        kind: "map",
        title: "Dockside district",
        maps: [
          {
            label: "2005",
            features: [
              b("water", 0, 0, 100, 10, "River"),
              b("building", 43, 11, 14, 7, "Fish market"),
              b("building", 2, 13, 12, 10, "Warehouse"),
              b("building", 15, 13, 12, 10, "Warehouse"),
              b("building", 28, 13, 12, 10, "Warehouse"),
              b("area", 16, 28, 29, 27, "Container yard"),
              b("area", 55, 28, 19, 27, "Container yard"),
              b("area", 78, 13, 20, 22, "Railway sidings"),
              b("building", 78, 39, 20, 16, "Coal store"),
              b("road", 47, 18, 6, 44, "Access road"),
              b("area", 55, 57, 11, 4, "Bus stop"),
              b("road", 0, 62, 100, 7, "Harbour Road"),
            ],
          },
          {
            label: "2025",
            features: [
              b("water", 0, 0, 100, 10, "River"),
              b("path", 0, 10, 100, 3, "Riverside walk"),
              b("building", 43, 13, 14, 7, "Fish market"),
              b("building", 2, 15, 12, 10, "Library"),
              b("building", 15, 15, 12, 14, "Apartments"),
              b("building", 28, 15, 12, 14, "Apartments"),
              b("building", 3, 34, 13, 22, "Mixed use"),
              b("area", 18, 34, 24, 22, "Public square"),
              b("building", 58, 34, 16, 22, "Mixed use"),
              b("sport", 78, 15, 20, 11, "Sports courts"),
              b("building", 78, 28, 20, 9, "Primary school"),
              b("building", 79, 40, 8, 16, "Tower"),
              b("building", 90, 40, 8, 16, "Tower"),
              b("trees", 43, 21, 3, 41),
              b("trees", 54, 21, 3, 41),
              b("road", 47, 20, 6, 42, "Market Lane (tram)"),
              b("area", 58, 57, 12, 4, "Tram stop"),
              b("road", 0, 62, 100, 7, "Harbour Road"),
            ],
          },
        ],
      },
    ],
  },
  "I7-03#1": { k: "bar", unit: "%", horizontal: true },
  "I7-04#1": { k: "pie", cols: [1, 2] },
  "I7-05#0": {
    k: "fixed",
    visuals: [
      {
        kind: "process",
        title: "How rainwater recharges an aquifer and returns to the sea",
        natural: true,
        cycle: true,
        steps: [
          { label: "Rain on the hills", note: "rain falls on upland hills", icon: "rain" },
          { label: "Run-off", note: "part runs off the slopes into streams", icon: "hills" },
          { label: "Into the soil", note: "some taken up by roots and returned to the air through leaves", icon: "plant" },
          { label: "Seeping down", note: "through porous sandstone to a layer of impermeable clay", icon: "layers" },
          { label: "Aquifer", note: "water collects above the clay and flows slowly downhill (several years)", icon: "drop" },
          { label: "Springs and wells", note: "at the foot of the hills", icon: "spring" },
          { label: "To the sea", note: "groundwater and streams reach the sea; evaporation forms clouds", icon: "sea" },
        ],
      },
    ],
  },
  "I7-06#1": { k: "bar", unit: "%" },
  "I7-07#0": {
    k: "list",
    visuals: (t) => [
      { kind: "pie", title: "Share of average monthly household spending, 2025 (%)", pies: [{ label: "2025", slices: t.rows.slice(0, -1).map((r) => ({ name: r[0], value: num(r[1]) })) }] },
      { kind: "bar", title: "Average monthly spending by category (million đồng)", unit: "million đồng", categories: t.rows.slice(0, -1).map((r) => r[0]), series: [2, 3].map((c) => ({ name: t.head[c].replace(/^Bar chart:\s*/, "").replace(/\s*\(.*\)/, ""), values: t.rows.slice(0, -1).map((r) => num(r[c])) })) },
    ],
  },
  "I7-08#1": { k: "line", unit: "%", across: true },
  "I7-09#1": { k: "bar", unit: "% of adults" },
  "I7-10#0": { k: "table" },
  "I7-11#0": { k: "line", unit: "% of workers", across: true },
  "I7-12#0": { k: "pie", cols: [1, 2], labels: ["2005 (total US$420 million)", "2025 (total US$1,150 million)"] },
  "I8-01#1": { k: "bar", unit: "hours per week", transpose: true },
  "I8-02#0": {
    k: "list",
    visuals: (t) => [
      { kind: "bar", title: "Household food waste per person (kg per year)", unit: "kg", categories: t.rows.map((r) => r[0]), series: [1, 2].map((c) => ({ name: t.head[c].replace(/^Waste\s*/, "").replace(/\s*\(kg\)/, ""), values: t.rows.map((r) => num(r[c])) })) },
      { kind: "table", title: "Composition of household food waste, 2025 (% of total)", columns: ["Country", "Fruit and vegetables", "Bread and cereals", "Other"], rows: t.rows.map((r) => [r[0], r[3], r[4], r[5]]) },
    ],
  },
  "I8-03#0": {
    k: "fixed",
    visuals: [
      {
        kind: "map",
        title: "A riverside district",
        maps: [
          {
            label: "2010",
            features: [
              b("area", 4, 4, 38, 32, "Low-rise housing"),
              b("building", 8, 8, 8, 6),
              b("building", 20, 8, 8, 6),
              b("building", 8, 24, 8, 6),
              b("building", 30, 24, 8, 6),
              b("field", 58, 4, 38, 34, "Farmland"),
              b("area", 4, 42, 38, 15, "Cargo port"),
              b("building", 6, 44, 10, 7, "Warehouse"),
              b("building", 18, 44, 10, 7, "Warehouse"),
              b("building", 60, 44, 32, 12, "Bus depot"),
              b("road", 46, 0, 8, 58, "Main road"),
              b("water", 0, 58, 100, 12, "River"),
            ],
          },
          {
            label: "2025",
            features: [
              b("area", 4, 4, 30, 32, "Low-rise housing"),
              b("building", 8, 8, 8, 6),
              b("building", 20, 8, 8, 6),
              b("building", 8, 24, 8, 6),
              b("car", 35, 6, 7, 28, "Car park"),
              b("building", 58, 4, 16, 12, "Apartments"),
              b("building", 78, 4, 16, 12, "Apartments"),
              b("building", 58, 19, 16, 12, "Apartments"),
              b("building", 78, 19, 18, 12, "Primary school"),
              b("trees", 4, 40, 34, 13, "Riverside park"),
              b("building", 60, 45, 34, 9, "Technology campus"),
              b("road", 56, 36, 44, 5, "New road"),
              b("building", 57, 41, 10, 3),
              b("area", 33, 37, 10, 5, "Station"),
              b("road", 44, 0, 12, 56, "Main road and light rail"),
              b("path", 0, 54, 100, 3, "Cycle path"),
              b("water", 0, 57, 100, 13, "River"),
              b("road", 46, 54, 8, 16, "Bridge"),
              b("building", 22, 57, 6, 8, "Pier"),
            ],
          },
        ],
      },
    ],
  },
  "I8-04#1": { k: "bar", unit: "%", horizontal: true },
  "I8-05#1": { k: "bar", unit: "US$ billion", skipLast: true },
  "I8-06#1": { k: "table" },
  "I8-07#0": {
    k: "fixed",
    visuals: [
      {
        kind: "process",
        title: "Making a lacquered bowl by hand",
        loop: { from: 7, to: 5, label: "bowls with flaws go back" },
        steps: [
          { label: "Shaping", note: "turned on a lathe from seasoned wood (1 day)", icon: "lathe" },
          { label: "Sealing", note: "cracks filled with lacquer and sawdust; wrapped in lacquered cloth (1 day)", icon: "brush" },
          { label: "Base coats", note: "4 layers of lacquer and clay; each dried and sanded (8 days)", icon: "brush" },
          { label: "Decoration", note: "eggshell and mother-of-pearl pressed in; gold leaf outline (2 days)", icon: "bowl" },
          { label: "Top coats", note: "6 clear layers; each dried and sanded (18 days)", icon: "brush" },
          { label: "Polishing", note: "charcoal powder, then the palm, until glossy (2 days)", icon: "polish" },
          { label: "Inspection", note: "checked for flaws (less than 1 day)", icon: "check" },
        ],
      },
    ],
  },
  "I8-08#1": { k: "line", unit: "%" },
  "I8-09#1": { k: "bar", unit: "%" },
  "I8-10#0": {
    k: "list",
    visuals: (t) => [
      { kind: "line", title: "Share of electricity generated by source (%)", unit: "%", x: ["2005", "2010", "2015", "2020", "2025"], series: t.rows.map((r) => ({ name: r[0], values: r.slice(1, 6).map(num) })) },
      { kind: "table", title: "Average cost of generating electricity ($ per MWh)", columns: ["Source", "2005", "2025"], rows: t.rows.map((r) => [r[0], r[6], r[7]]) },
    ],
  },
  "I8-11#0": { k: "pie", cols: [1, 2] },
  "I8-12#0": { k: "line", unit: "$ billion", across: true },
};

/** Words in the old prompts that pointed learners to the data table; the real test shows only the drawing. */
function cleanPrompt(p: string, table: boolean): string {
  let s = p
    .split(/\n\s*\n/)
    .filter((x) => !/^Map [12] \(/.test(x.trim()))
    .join("\n\n");
  s = s
    .replace(/\s*\(practice data; the (figures|points) (from the (chart|charts|graph) |on the graph )?(are|is) given in the table\)/gi, " (practice data)")
    .replace(/\s*\(practice data; the figures are given in the table\)/gi, " (practice data)")
    .replace(/\s*\(practice data; the table gives the figures shown in the chart\)/gi, " (practice data)")
    .replace(/\s*\(practice data, US\$ billion; the figures are given in the table\)/gi, " (practice data, US$ billion)")
    .replace(/\s*The (figures|diagram|maps) (are|is) (given|described) in (the table below|words)\.?/gi, "")
    .replace(/\s*The table lists (the stages shown in the diagram|every feature of both maps)\./gi, "")
    .replace(/\s*Both charts are given in the table\./gi, "")
    .replace(/\s*The diagram has no picture here, so read the stages carefully:[^]*?begins again\./i, "")
    .replace(/\s*The diagram, described here in words and in the table,[^]*?Stage 5\./i, "")
    .replace(/\s*In 2010, the river ran[^]*?north-east\./i, "")
    .replace(/\s*In both years, the village centre[^]*?market was\./i, "");
  if (!table) s = s.replace(/;\s*the table[^)]*\)/gi, ")");
  return s.replace(/ {2,}/g, " ").trim();
}

export type DrawnTask = { prompt: string; visuals: Visual[] };

/** The drawing(s) for one Task 1 writing task, with the prompt as it appears in the test; null when it has none. */
export function task1Drawing(code: string, index: number, t: Task): DrawnTask | null {
  const spec = SPECS[`${code}#${index}`];
  if (!spec || !t.table) return null;
  const visuals = fromTable(t.table, spec);
  return { prompt: cleanPrompt(t.prompt, visuals.some((v) => v.kind === "table")), visuals };
}

export const TASK1_KEYS = Object.keys(SPECS);
