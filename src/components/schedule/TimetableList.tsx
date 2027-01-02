/** Every lesson of the timetable in order, unit by unit, with how far the class is. */
import Link from "next/link";
import { dayText, dayYear } from "@/lib/course/timetable";
import type { TimetableLesson } from "@/lib/course/timetable-data";

export default function TimetableList({ lessons, now }: { lessons: TimetableLesson[]; now: number }) {
  const classes = [...new Map(lessons.map((l) => [l.classId, l.className]))];
  const over = (l: TimetableLesson) => Date.parse(l.starts) + l.minutes * 60_000 < now;
  return (
    <div className="space-y-3" data-timetable-list>
      {classes.map(([id, name]) => {
        const list = lessons.filter((l) => l.classId === id);
        const done = list.filter(over).length;
        const nextId = list.find((l) => !over(l))?.id;
        const groups: { title: string; list: TimetableLesson[] }[] = [];
        for (const l of list) {
          const t = l.unit ?? "Other lessons";
          if (groups[groups.length - 1]?.title === t) groups[groups.length - 1].list.push(l);
          else groups.push({ title: t, list: [l] });
        }
        return (
          <section key={id} className="card space-y-3">
            <div>
              <h2 className="h2">{classes.length > 1 ? name : "All lessons"}</h2>
              <p className="text-sm text-mute">{done} of {list.length} lessons finished · {dayYear(list[0].date)} to {dayYear(list[list.length - 1].date)}</p>
              <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-paper-2"><div className="h-full bg-brand-600" style={{ width: `${Math.round((done / list.length) * 100)}%` }} /></div>
            </div>
            <div className="dash-scroll" style={{ "--scroll": "calc(100dvh - 300px)" } as React.CSSProperties}>
              {groups.map((g, i) => (
                <div key={i} className="border-t border-line py-2 first:border-0">
                  <h3 className="text-sm font-bold">{g.title}</h3>
                  <ul>
                    {g.list.map((l) => (
                      <li key={l.id}>
                        <Link href={`/lesson/${l.id}`} prefetch={false} className={`flex flex-wrap items-baseline gap-x-3 rounded-lg px-2 py-1 text-sm hover:bg-paper-2 ${l.id === nextId ? "bg-lime-100" : ""} ${over(l) ? "text-mute" : ""}`}>
                          <span className="w-36 shrink-0 font-bold tabular-nums">{over(l) ? "✓ " : ""}{dayText(l.date)} {l.time}</span>
                          <span className="min-w-0 flex-1 basis-48">{l.title ?? l.topic ?? "Class lesson"}</span>
                          {l.id === nextId && <span className="badge bg-lime-300">next</span>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
