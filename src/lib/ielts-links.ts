/** Where a library class task opens: a Writing question, a Speaking set, a full Speaking mock test or a Library lesson. */
export function ieltsHref(kind: string, item: string) {
  if (kind === "writing") return `/writing/${item}`;
  if (kind === "lesson") return `/library/${item}`;
  if (kind === "reading" || kind === "listening") return `/tests/${kind}/${item}`;
  if (item.startsWith("mock-")) return `/speaking/mock?set=${item}`;
  return `/speaking/${item}`;
}
