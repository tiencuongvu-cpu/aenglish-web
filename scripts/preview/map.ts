/* eslint-disable */
export function mapHref(h: string) {
  if (!h.startsWith("/") || h.startsWith("//")) return h;
  const [pathq, hash] = h.split("#");
  const path = pathq.split("?")[0].replace(/\/$/, "");
  const name = path === "" ? "home" : path.slice(1).replace(/\//g, "__");
  const known: string[] = (window as any).__pages ?? [];
  const file = known.includes(name) ? name + ".html" : "not-in-preview.html";
  return file + (hash ? "#" + hash : "");
}
