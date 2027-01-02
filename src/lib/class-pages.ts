import type { PageLink } from "@/components/dash/Workspace";

/** The pages of one class, in the menu at the side of each of them. */
export function classPages(id: string, active: "dashboard" | "class" | "schedule"): PageLink[] {
  const at = `/teacher/classes/${id}`;
  return [
    { href: `${at}/dashboard`, label: "Dashboard", icon: "📊", active: active === "dashboard" },
    { href: at, label: "Class work", icon: "🏫", active: active === "class" },
    { href: `${at}/schedule`, label: "Timetable", icon: "📅", active: active === "schedule" },
  ];
}
