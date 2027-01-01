import type { FileLink } from "@/lib/andsat/hand-in";

export default function Files({ list }: { list: FileLink[] }) {
  if (!list.length) return null;
  return <ul className="flex flex-wrap gap-3">{list.map((f) => <li key={f.url}><a href={f.url} target="_blank" rel="noopener" className="block text-sm font-bold text-brand-700 underline">{f.image
    // eslint-disable-next-line @next/next/no-img-element -- a private, signed address that changes every hour
    ? <img src={f.url} alt={f.name} className="h-44 rounded-xl border border-line object-cover" loading="lazy" /> : f.name}</a></li>)}</ul>;
}
