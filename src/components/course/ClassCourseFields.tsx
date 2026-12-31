"use client";

import { useState } from "react";
import { DSAT_COURSES } from "@/lib/class-course";
import { coursesIn } from "@/lib/course/catalogue";
import { SERIES } from "@/lib/course/series";

/**
 * Create-class fields: which course the class teaches (required), or "Other class" for extra
 * practice with no paid course. A course sets the class's level itself; only "Other class" asks for one.
 */
export default function ClassCourseFields({ levels, idPrefix, teacherNote = false }: { levels: readonly string[]; idPrefix: string; teacherNote?: boolean }) {
  const [course, setCourse] = useState("");
  return (
    <>
      <div className="sm:col-span-2">
        <label className="label" htmlFor={`${idPrefix}-course`}>Course</label>
        <select className="input" id={`${idPrefix}-course`} name="course" required value={course} onChange={(e) => setCourse(e.target.value)}>
          <option value="" disabled>Choose the course this class teaches…</option>
          {SERIES.map((x) => (
            <optgroup key={x.id} label={x.school}>
              {coursesIn(x.id).map((c) => (
                <option key={c.level} value={c.level}>{c.name}</option>
              ))}
            </optgroup>
          ))}
          <optgroup label="ADSAT (Digital SAT)">
            {Object.entries(DSAT_COURSES).map(([v, n]) => (
          <option key={v} value={v}>{n}</option>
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
