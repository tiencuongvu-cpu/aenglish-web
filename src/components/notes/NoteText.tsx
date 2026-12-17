/**
 * Shows lesson notes written with simple formatting. No HTML is ever used: every piece is built as a
 * React element, so a note can't run code or load anything. Supported:
 *   # / ## / ### headings, - or * bullets, 1. numbered lists, > tip lines, | a | b | tables,
 *   **bold**, _italic_, `word`, [text](https://link), and blank lines between paragraphs.
 */
import type { ReactNode } from "react";

const INLINE =
  /(\*\*[^*]+\*\*|_[^_]+_|`[^`]+`|\[[^\]]+\]\(https?:\/\/[^)\s]+\))/g;

function inline(text: string, key: string): ReactNode[] {
  return text.split(INLINE).map((part, i) => {
    const k = `${key}-${i}`;
    if (/^\*\*[^*]+\*\*$/.test(part))
      return <strong key={k}>{part.slice(2, -2)}</strong>;
    if (/^_[^_]+_$/.test(part)) return <em key={k}>{part.slice(1, -1)}</em>;
    if (/^`[^`]+`$/.test(part))
      return (
        <code key={k} className="rounded bg-butter-100 px-1">
          {part.slice(1, -1)}
        </code>
      );
    const link = /^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/.exec(part);
    if (link) {
      return (
        <a
          key={k}
          href={link[2]}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="font-semibold text-brand-700 underline"
        >
          {link[1]}
        </a>
      );
    }
    return part;
  });
}

type Block =
  | { t: "h"; level: number; text: string }
  | { t: "p"; text: string }
  | { t: "ul" | "ol"; items: string[] }
  | { t: "tip"; text: string }
  | { t: "table"; rows: string[][] };

const STARTS_BLOCK = /^(#{1,3}\s|[-*]\s|\d+[.)]\s|>|\|)/;

export function noteBlocks(src: string): Block[] {
  const out: Block[] = [];
  const lines = src.replace(/\r\n?/g, "\n").split("\n");
  let i = 0;
  while (i < lines.length) {
    const s = lines[i].trim();
    if (!s) {
      i++;
      continue;
    }
    const h = /^(#{1,3})\s+(.+)$/.exec(s);
    if (h) {
      out.push({ t: "h", level: h[1].length, text: h[2] });
      i++;
      continue;
    }
    if (/^[-*]\s+/.test(s)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim()))
        items.push(lines[i++].trim().replace(/^[-*]\s+/, ""));
      out.push({ t: "ul", items });
      continue;
    }
    if (/^\d+[.)]\s+/.test(s)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+[.)]\s+/.test(lines[i].trim()))
        items.push(lines[i++].trim().replace(/^\d+[.)]\s+/, ""));
      out.push({ t: "ol", items });
      continue;
    }
    if (s.startsWith(">")) {
      const parts: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">"))
        parts.push(lines[i++].trim().replace(/^>\s?/, ""));
      out.push({ t: "tip", text: parts.join(" ") });
      continue;
    }
    if (s.startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        const r = lines[i++]
          .trim()
          .replace(/^\||\|$/g, "")
          .split("|")
          .map((c) => c.trim());
        if (!r.every((c) => /^:?-{2,}:?$/.test(c))) rows.push(r);
      }
      out.push({ t: "table", rows });
      continue;
    }
    const parts: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !STARTS_BLOCK.test(lines[i].trim())
    )
      parts.push(lines[i++].trim());
    out.push({ t: "p", text: parts.join(" ") });
  }
  return out;
}

export default function NoteText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const blocks = noteBlocks(text);
  if (!blocks.length) return null;
  return (
    <div className={`space-y-3 leading-7 ${className}`}>
      {blocks.map((b, i) => {
        const k = String(i);
        switch (b.t) {
          case "h":
            if (b.level === 1)
              return (
                <h3 key={k} className="font-display text-2xl font-bold">
                  {inline(b.text, k)}
                </h3>
              );
            if (b.level === 2)
              return (
                <h4 key={k} className="font-display text-xl font-bold">
                  {inline(b.text, k)}
                </h4>
              );
            return (
              <h5 key={k} className="font-bold">
                {inline(b.text, k)}
              </h5>
            );
          case "ul":
            return (
              <ul key={k} className="list-disc space-y-1 pl-6">
                {b.items.map((it, j) => (
                  <li key={j}>{inline(it, `${k}-${j}`)}</li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={k} className="list-decimal space-y-1 pl-6">
                {b.items.map((it, j) => (
                  <li key={j}>{inline(it, `${k}-${j}`)}</li>
                ))}
              </ol>
            );
          case "tip":
            return (
              <p
                key={k}
                className="rounded-2xl border-l-4 border-tang-500 bg-tang-100 px-4 py-2"
              >
                <span aria-hidden="true">💡 </span>
                {inline(b.text, k)}
              </p>
            );
          case "table":
            return (
              <div key={k} className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <tbody>
                    {b.rows.map((r, j) => (
                      <tr
                        key={j}
                        className={j === 0 ? "bg-lilac-100 font-bold" : ""}
                      >
                        {r.map((c, n) => (
                          <td key={n} className="border border-line px-2 py-1">
                            {inline(c, `${k}-${j}-${n}`)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          default:
            return <p key={k}>{inline(b.text, k)}</p>;
        }
      })}
    </div>
  );
}
