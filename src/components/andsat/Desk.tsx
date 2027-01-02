"use client";

import { createContext, useContext, useEffect, useId, useRef, useState } from "react";
import * as boardFile from "../../../public/andsat/js/board.js";
import "../../../public/andsat/css/board.css";
import type { BoardData } from "@/lib/andsat/board-data";

type State = Record<string, string | number | boolean>;
type Handle = { set(s: State): void; off(): void };
type Fx = { redo(ids: string[]): void; go(view: string, s: State): void };
type Lib = { html(v: string, d: BoardData, s: State): string; mount(el: HTMLElement, v: string, d: BoardData, s: State, fx: Fx): Handle };
const Kit = ((boardFile as { default?: Lib }).default ?? boardFile) as Lib;
type View = "err" | "skill" | "score" | "study" | "work" | "money";

const Ctx = createContext<{ data: BoardData | null; go: Fx["go"]; reg(v: string, h: Handle | null): void }>({ data: null, go: () => {}, reg: () => {} });

/** One interactive report. The server already draws it; the browser only makes it answer taps. */
export function Board({ view, state }: { view: View; state?: State }) {
  const { data, go, reg } = useContext(Ctx);
  const el = useRef<HTMLDivElement>(null);
  const [first] = useState(() => (data ? Kit.html(view, data, state ?? {}) : ""));
  const now = useRef({ state, go, reg });
  now.current = { state, go, reg };
  useEffect(() => {
    if (!el.current || !data) return;
    const h = Kit.mount(el.current, view, data, now.current.state ?? {}, {
      go: (v, s) => now.current.go(v, s),
      redo: (ids) => { try { sessionStorage.setItem("adsat.redo", JSON.stringify(ids)); } catch { /* the error log page still opens */ } location.assign("/andsat/index.html#lam-lai"); },
    });
    now.current.reg(view, h);
    return () => { h.off(); now.current.reg(view, null); };
  }, [data, view]);
  return <div ref={el} className="cv-host" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: first }} />;
}

export type DeskTab = { id: string; label: string; value: React.ReactNode; note?: React.ReactNode; alert?: boolean; view?: View; state?: State; body?: React.ReactNode };

/**
 * A dashboard that fits one computer screen: a row of numbers that are also the menu, and the chosen report below.
 * The address keeps the open tab (#so-loi), so a link can point straight at it.
 */
export default function Desk({ title, sub, actions, tabs, data, label = "Các mục" }: { title: React.ReactNode; sub?: React.ReactNode; actions?: React.ReactNode; tabs: DeskTab[]; data: BoardData | null; label?: string }) {
  const [on, setOn] = useState(tabs[0].id);
  const uid = useId(), boards = useRef(new Map<string, Handle>()), list = useRef<HTMLDivElement>(null), desk = useRef<HTMLDivElement>(null);
  // Whatever stands above the desk (header, a notice) is taken off its height, so the page itself never scrolls.
  useEffect(() => {
    const fit = () => { if (desk.current) desk.current.style.setProperty("--top", `${Math.round(desk.current.getBoundingClientRect().top + scrollY)}px`); };
    fit();
    addEventListener("resize", fit);
    return () => removeEventListener("resize", fit);
  }, []);
  const open = (id: string, keep = true) => { setOn(id); if (keep) history.replaceState(history.state, "", `#${id}`); };
  useEffect(() => {
    // "#id" opens a tab; the id of anything inside a tab opens that tab and scrolls to it.
    const read = () => {
      const h = decodeURIComponent(location.hash.slice(1));
      if (!h) return;
      if (tabs.some((t) => t.id === h)) return open(h, false);
      const inside = document.getElementById(h), pane = inside?.closest<HTMLElement>("[data-pane]");
      if (pane) { open(pane.dataset.pane!, false); requestAnimationFrame(() => inside!.scrollIntoView({ block: "start" })); }
    };
    read();
    addEventListener("hashchange", read);
    return () => removeEventListener("hashchange", read);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => { list.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest", inline: "center" }); }, [on]);
  const go: Fx["go"] = (view, s) => {
    const t = tabs.find((x) => x.view === view);
    if (!t) return;
    boards.current.get(view)?.set(s);
    open(t.id);
  };
  const key = (e: React.KeyboardEvent, i: number) => {
    const n = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : -1;
    if (n < 0 || !tabs[n]) return;
    e.preventDefault();
    open(tabs[n].id);
    list.current?.querySelectorAll<HTMLElement>('[role="tab"]')[n]?.focus();
  };
  return (
    <Ctx.Provider value={{ data, go, reg: (v, h) => { if (h) boards.current.set(v, h); else boards.current.delete(v); } }}>
      <div className="desk" ref={desk}>
        <div className="dhd"><div><h1>{title}</h1>{sub && <p>{sub}</p>}</div>{actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}</div>
        <div className="dtb" role="tablist" aria-label={label} ref={list}>
          {tabs.map((t, i) => (
            <button key={t.id} type="button" role="tab" id={`${uid}-${t.id}`} aria-selected={on === t.id} aria-controls={`${uid}-p-${t.id}`} tabIndex={on === t.id ? 0 : -1} onClick={() => open(t.id)} onKeyDown={(e) => key(e, i)}>
              <span>{t.label}</span><b>{t.value}</b>{t.note && <small className={t.alert ? "al" : undefined}>{t.note}</small>}
            </button>
          ))}
        </div>
        <div className="dst">
          {tabs.map((t) => (
            <div key={t.id} role="tabpanel" id={`${uid}-p-${t.id}`} aria-labelledby={`${uid}-${t.id}`} data-pane={t.id} className="dpn" hidden={on !== t.id}>
              {t.view && data ? <Board view={t.view} state={t.state} /> : t.body}
            </div>
          ))}
        </div>
      </div>
    </Ctx.Provider>
  );
}
