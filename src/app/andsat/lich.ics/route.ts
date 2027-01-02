/** The lessons of the signed-in person as a calendar file, for the phone's own calendar. Opening it again updates the same events. */
import { dsatClasses, myClasses, type Lesson } from "@/lib/andsat/data";
import { getSessionProfile } from "@/lib/auth";
import { SITE } from "@/lib/mail";

export const dynamic = "force-dynamic";
const esc = (s: string) => s.replace(/[\\;,]/g, (c) => `\\${c}`).replace(/\r?\n/g, "\\n");
const stamp = (t: number) => new Date(t).toISOString().replace(/[-:]|\.\d+/g, "");
/** Calendar lines hold 75 bytes; longer ones go on after a line break and a space. */
function fold(line: string) {
  const out: string[] = [];
  let cur = "", size = 0;
  for (const ch of line) { const n = Buffer.byteLength(ch); if (size + n > 73) { out.push(cur); cur = " "; size = 1; } cur += ch; size += n; }
  return [...out, cur].join("\r\n");
}

export async function GET(req: Request) {
  const { supabase, user, profile } = await getSessionProfile();
  if (!user || !profile || profile.status !== "active") return new Response(null, { status: 302, headers: { Location: "/andsat/login" } });
  const only = new URL(req.url).searchParams.get("lop"), mine = profile.role === "student" ? await dsatClasses(supabase) : (await myClasses(supabase, user.id)).list;
  // The admin may open any class; Row Level Security keeps everyone else to their own.
  const classes = only ? (await dsatClasses(supabase)).filter((c) => c.id === only) : mine, name = new Map(classes.map((c) => [c.id, c.name]));
  const { data } = classes.length ? await supabase.from("class_sessions").select("id, class_id, starts_at, minutes, topic, place").in("class_id", classes.map((c) => c.id)).gte("starts_at", new Date(Date.now() - 86_400_000).toISOString()).order("starts_at").limit(500) : { data: [] };
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ADSAT//Lich hoc//VI", "CALSCALE:GREGORIAN", "X-WR-CALNAME:Lịch học ADSAT",
    ...((data ?? []) as Lesson[]).flatMap((s) => { const t = Date.parse(s.starts_at); return ["BEGIN:VEVENT", `UID:${s.id}@adsat`, `DTSTAMP:${stamp(Date.now())}`, `SEQUENCE:${Math.floor(Date.now() / 60_000)}`, `DTSTART:${stamp(t)}`, `DTEND:${stamp(t + s.minutes * 60_000)}`, `SUMMARY:${esc(`${name.get(s.class_id)}: ${s.topic || "Buổi học"}`)}`, ...(s.place ? [`LOCATION:${esc(s.place)}`] : []), `URL:${SITE}/andsat/buoi-hoc/${s.id}`, "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:Sắp tới giờ học", "TRIGGER:-PT30M", "END:VALARM", "END:VEVENT"]; }),
    "END:VCALENDAR"];
  return new Response(`${lines.map(fold).join("\r\n")}\r\n`, { headers: { "Content-Type": "text/calendar; charset=utf-8", "Content-Disposition": 'attachment; filename="lich-adsat.ics"', "Cache-Control": "private, no-store" } });
}
