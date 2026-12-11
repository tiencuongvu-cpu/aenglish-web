/** Where an IELTS class task opens: a Writing question, a Speaking set or a full Speaking mock test. */
export function ieltsHref(kind: string, item: string) {
  if (kind === "writing") return `/writing/${item}`;
  if (item.startsWith("mock-")) return `/speaking/mock?set=${item}`;
  return `/speaking/${item}`;
}
