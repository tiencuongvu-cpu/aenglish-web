import type { Tab } from "@/components/admin/growth/SectionTabs";

export const MARKETING_BASE = "/admin/marketing";

/** The Marketing tab row: same component and look as Research & Scholarship. */
export function marketingTabs(counts: { tasks?: number } = {}): Tab[] {
  return [
    { key: "overview", href: MARKETING_BASE, label: "Overview", icon: "🧭" },
    { key: "tasks", href: `${MARKETING_BASE}/tasks`, label: "Tasks", icon: "✅", count: counts.tasks },
    { key: "calendar", href: `${MARKETING_BASE}/calendar`, label: "Calendar", icon: "🗓️" },
    { key: "numbers", href: `${MARKETING_BASE}/numbers`, label: "Weekly numbers", icon: "✍️" },
    { key: "files", href: `${MARKETING_BASE}/files`, label: "Files", icon: "📁" },
    { key: "reports", href: `${MARKETING_BASE}/reports`, label: "Reports", icon: "📊" },
    { key: "guide", href: `${MARKETING_BASE}/guide`, label: "Guide", icon: "📘" },
  ];
}
