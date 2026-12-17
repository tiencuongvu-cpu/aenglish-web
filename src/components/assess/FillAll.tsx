"use client";

/** One tap to set every empty rating in the form, so the teacher only changes the few who differ. */
export default function FillAll({ formId }: { formId: string }) {
  const fill = (value: string) => {
    const form = document.getElementById(formId);
    if (!form) return;
    form.querySelectorAll<HTMLSelectElement>("select[data-rating]").forEach((s) => {
      if (!s.value) s.value = value;
    });
  };
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      <span className="text-mute">Quick start: set every empty rating to</span>
      <button type="button" className="btn-soft text-sm" onClick={() => fill("3")}>Met</button>
      <button type="button" className="btn-ghost text-sm" onClick={() => fill("2")}>Developing</button>
      <span className="text-mute">then change the few who differ.</span>
    </div>
  );
}
