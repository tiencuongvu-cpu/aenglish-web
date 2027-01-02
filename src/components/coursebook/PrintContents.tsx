/** The Contents page of a printed book: every line is a link, with a page number that WeasyPrint fills in (see course.css). */
export type PrintTocRow = { id: string; label: string; code?: string; sub?: boolean };

export default function PrintContents({ rows, title = "Contents", note }: { rows: PrintTocRow[]; title?: string; note?: string }) {
  return (
    <section className="bk-front">
      <h2 className="bk-front-h" id="contents">
        {title}
      </h2>
      <div className={rows.length > 32 ? "cb-toc cb-toc-long" : "cb-toc"}>
        {rows.map((r) => (
          <a key={r.id} href={`#${r.id}`} className={r.sub ? "cb-toc-sub" : undefined}>
            {r.code && <b>{r.code}</b>}
            {r.label}
          </a>
        ))}
      </div>
      {note && <p className="bk-toc-note">{note}</p>}
    </section>
  );
}
