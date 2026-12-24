import type { Tab } from "@/components/admin/growth/SectionTabs";

export const RESEARCH_BASE = "/admin/research";

export function researchTabs(counts: { tasks?: number } = {}): Tab[] {
  return [
    { key: "overview", href: RESEARCH_BASE, label: "Overview", icon: "🧭" },
    { key: "project", href: `${RESEARCH_BASE}/project`, label: "The project", icon: "📖" },
    { key: "tasks", href: `${RESEARCH_BASE}/tasks`, label: "Tasks", icon: "✅", count: counts.tasks },
    { key: "calendar", href: `${RESEARCH_BASE}/calendar`, label: "Calendar", icon: "🗓️" },
    { key: "data", href: `${RESEARCH_BASE}/data`, label: "Research data", icon: "🔬" },
    { key: "scholarships", href: `${RESEARCH_BASE}/scholarships`, label: "Scholarships", icon: "🎓" },
    { key: "files", href: `${RESEARCH_BASE}/files`, label: "Files", icon: "📁" },
    { key: "reports", href: `${RESEARCH_BASE}/reports`, label: "Reports", icon: "📊" },
    { key: "guide", href: `${RESEARCH_BASE}/guide`, label: "Guide", icon: "📘" },
  ];
}
