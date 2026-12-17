import { ageOn, showPhone, type ParentFields } from "@/lib/parent-details";

/** Staff view of a student's date of birth and parent details (teacher student page, admin person page). */
export default function ParentInfoLine({ fields }: { fields: ParentFields | null }) {
  if (!fields) return null;
  const age = fields.birth_date ? ageOn(fields.birth_date) : null;
  return (
    <span className="block text-sm text-ink-2" data-parent-info>
      <b>Age:</b> {age === null ? "date of birth not given yet" : `${age}${age < 18 ? " (under 18)" : ""}`}
      {" · "}
      <b>Parent:</b> {fields.parent_name || "no name yet"}
      {fields.parent_phone ? ` · ${showPhone(fields.parent_phone)}` : ""}
      {fields.parent_email ? ` · ${fields.parent_email}` : ""}
    </span>
  );
}
