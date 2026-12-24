"use client";

import { useState } from "react";
import { COURSES } from "@/lib/course/catalogue";

/**
 * Create-class fields: which of the ten courses the class teaches (required), or "Other class" for extra
 * practice with no paid course. A course sets the class's level itself; only "Other class" asks for one.
 */
export default function ClassCourseFields({ levels, idPrefix, teacherNote = false }: { levels: readonly string[]; idPrefix: string; teacherNote?: boolean }) {
  const [course, setCourse] = useState("");
  const core = COURSES.filter((c) => c.series === "core");
  const ielts = COURSES.filter((c) => c.series === "ielts");
  const exam10 = COURSES.filter((c) => c.series === "exam10");
  return (
    <>
      <div className="sm:col-span-2">
        <label className="label" htmlFor={`${idPrefix}-course`}>Course</label>
        <select className="input" id={`${idPrefix}-course`} name="course" required value={course} onChange={(e) => setCourse(e.target.value)}>
          <option value="" disabled>Choose the course this class teaches…</option>
          <optgroup label="Aenglish Core English">
            {core.map((c) => (
              <option key={c.level} value={c.level}>{c.name}</option>
            ))}
          </optgroup>
          <optgroup label="Aenglish Academic IELTS">
            {ielts.map((c) => (
              <option key={c.level} value={c.level}>{c.name}</option>
            ))}
          </optgroup>
          <optgroup label="Aenglish Exam English">
            {exam10.map((c) => (
              <option key={c.level} value={c.level}>{c.name}</option>
            ))}
          </optgroup>
          <option value="NONE">Other class (extra practice, no course)</option>
        </select>
        <p className="mt-1 text-xs text-mute">
          {course === "NONE"
            ? "Students in this class get the class work only, no paid course."
            : teacherNote
              ? "Students you add open this course. The school confirms the course for new classes."
              : "Students you add open this course: units, books, homework, tests and certificate."}
        </p>
      </div>
      {course === "NONE" && (
        <div>
          <label className="label" htmlFor={`${idPrefix}-level`}>CEFR level</label>
          <select className="input" id={`${idPrefix}-level`} name="level" defaultValue="B1">
            {levels.map((l) => (
              <option key={l}>{l}</option>
            ))}
          </select>
        </div>
      )}
    </>
  );
}
