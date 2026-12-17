"use client";

import { makeTags, readTags, SKILLS, TIP_COURSES, TYPES, type CourseId, type SkillId } from "@/lib/tips/taxonomy";

export type TipPick = { skill: SkillId | ""; type: string; courses: CourseId[] };

/** The editor's starting choice from a post's saved tags. */
export function pickFromTags(tags?: string[] | null): TipPick {
  const t = readTags(tags);
  return { skill: t.skills[0] ?? "", type: t.types[0] ?? "", courses: t.courses };
}

/**
 * Study tips: skill, question type and courses for one tip. Students filter /tips by these, and the AI
 * writer follows the ready-made guide for the chosen type. Sends them to the server as a hidden "tags" field.
 */
export default function TipTagPicker({ value, onChange }: { value: TipPick; onChange: (v: TipPick) => void }) {
  const { skill, type, courses } = value;
  const tags = makeTags({ skills: skill ? [skill] : [], types: type ? [type] : [], courses });
  return (
    <fieldset className="grid gap-3 rounded-2xl border-2 border-dashed border-line p-4 sm:grid-cols-2">
      <legend className="px-1 text-sm font-bold">Sort this tip (students filter Study tips by these)</legend>
      <label className="block">
        <span className="label">Skill</span>
        <select className="input" value={skill} onChange={(e) => onChange({ ...value, skill: e.target.value as SkillId | "", type: "" })}>
          <option value="">Choose a skill</option>
          {SKILLS.map((x) => (
            <option key={x.id} value={x.id}>
              {x.label}
            </option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="label">Question or task type</span>
        <select className="input" value={type} onChange={(e) => onChange({ ...value, type: e.target.value })} disabled={!skill}>
          <option value="">{skill ? "Any type in this skill" : "Choose a skill first"}</option>
          {(skill ? TYPES[skill] : []).map((x) => (
            <option key={x.id} value={x.id}>
              {x.label}
            </option>
          ))}
        </select>
      </label>
      <div className="sm:col-span-2">
        <span className="label">Courses it suits (tick one or more)</span>
        <div className="flex flex-wrap gap-2">
          {TIP_COURSES.map((c) => {
            const on = courses.includes(c.id);
            return (
              <label key={c.id} className={`chip cursor-pointer ${on ? "bg-lime-300" : ""}`}>
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={on}
                  onChange={() => onChange({ ...value, courses: on ? courses.filter((x) => x !== c.id) : [...courses, c.id] })}
                />
                {on ? "✓ " : ""}
                {c.label}
              </label>
            );
          })}
        </div>
      </div>
      <input type="hidden" name="tags" value={tags.join(",")} />
    </fieldset>
  );
}
