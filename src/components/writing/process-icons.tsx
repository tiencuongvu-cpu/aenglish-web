/**
 * Small line drawings for Writing Task 1 process diagrams (Vu, 17 Dec 2026: "like the real test,
 * including the drawings"). Each icon is drawn in a 64 × 64 box in plain ink with one light tint,
 * like the simple labelled pictures in real Academic IELTS process diagrams. Original drawings.
 */
import type { ReactNode } from "react";

export type ProcessIcon =
  | "hand" | "leaves" | "steam" | "roller" | "hotair" | "sieve" | "packet" | "truck" | "sun" | "plant"
  | "cloud" | "rain" | "river" | "ground" | "sea" | "bin" | "magnet" | "shredder" | "furnace" | "mould"
  | "can" | "shop" | "roof" | "pipe" | "drain" | "tank" | "pump" | "house" | "turtle" | "eggs"
  | "thermometer" | "hatchling" | "seaweed" | "heart" | "sort" | "mixer" | "bubbles" | "paperroll" | "flower" | "hive"
  | "honeycomb" | "smoke" | "knife" | "spinner" | "jar" | "filter" | "membrane" | "outlet" | "drop" | "larva"
  | "pupa" | "mosquito" | "heap" | "field" | "bowl" | "grinder" | "stick" | "rack" | "flame" | "step"
  | "brush" | "lathe" | "check" | "polish" | "layers" | "hills" | "spring" | "bolt" | "bag";

const INK = "#2d2c36";
const T = { sky: "#d6ecff", lime: "#e2f7b6", butter: "#fff1c2", rose: "#ffd9e2", lilac: "#e6e0ff", sand: "#f6e7c8", grey: "#eceaf2" };

const P = { fill: "none", stroke: INK, strokeWidth: 2.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

/** Shapes for each icon, in a 64 × 64 box. */
const ICONS: Record<ProcessIcon, ReactNode> = {
  hand: (
    <>
      <path {...P} fill={T.lime} d="M40 8c8 2 12 10 8 18-6-1-10-6-8-18z" />
      <path {...P} d="M44 26l-4 8" />
      <path {...P} fill={T.butter} d="M14 52V34c0-3 5-3 5 0v8-14c0-3 5-3 5 0v12-14c0-3 5-3 5 0v14-10c0-3 5-3 5 0v18c0 6-4 10-10 10h-4c-4 0-6-3-6-6z" />
    </>
  ),
  leaves: (
    <>
      <path {...P} fill={T.grey} d="M6 46h52l-4 8H10z" />
      <path {...P} fill={T.lime} d="M14 44c0-8 6-12 12-12 0 6-4 12-12 12zM30 44c2-8 8-11 14-10-1 6-6 11-14 10zM44 44c2-6 7-8 12-7-1 5-5 8-12 7z" />
    </>
  ),
  steam: (
    <>
      <path {...P} fill={T.grey} d="M12 34h40v8c0 8-6 14-14 14H26c-8 0-14-6-14-14z" />
      <path {...P} d="M8 34h48" />
      <path {...P} d="M22 28c-4-4 4-8 0-12M32 28c-4-4 4-8 0-12M42 28c-4-4 4-8 0-12" />
    </>
  ),
  roller: (
    <>
      <circle {...P} fill={T.lilac} cx="32" cy="22" r="10" />
      <circle {...P} fill={T.lilac} cx="32" cy="46" r="10" />
      <path {...P} d="M4 34h56" />
      <path {...P} d="M50 30l6 4-6 4" />
    </>
  ),
  hotair: (
    <>
      <rect {...P} fill={T.grey} x="8" y="40" width="48" height="10" rx="2" />
      <path {...P} stroke="#e8590c" d="M16 34c-4-5 4-8 0-13M28 34c-4-5 4-8 0-13M40 34c-4-5 4-8 0-13M52 34c-4-5 4-8 0-13" />
      <path {...P} d="M10 56h44" />
    </>
  ),
  sieve: (
    <>
      <path {...P} fill={T.grey} d="M8 22h48l-6 18H14z" />
      <path {...P} d="M18 26v10M26 26v10M34 26v10M42 26v10M50 26l-2 8" />
      <path {...P} d="M4 22h56" />
      <path {...P} d="M24 46v4M32 48v6M40 46v4" />
    </>
  ),
  packet: (
    <>
      <path {...P} fill={T.butter} d="M14 18h36l-2 38H16z" />
      <path {...P} d="M14 18l4-8h28l4 8" />
      <rect {...P} x="22" y="30" width="20" height="12" rx="2" />
    </>
  ),
  truck: (
    <>
      <rect {...P} fill={T.sky} x="4" y="20" width="34" height="24" rx="2" />
      <path {...P} fill={T.butter} d="M38 28h12l8 8v8H38z" />
      <circle {...P} fill="#fff" cx="16" cy="48" r="5" />
      <circle {...P} fill="#fff" cx="48" cy="48" r="5" />
    </>
  ),
  sun: (
    <>
      <circle {...P} fill={T.butter} cx="32" cy="32" r="11" />
      <path {...P} d="M32 6v8M32 50v8M6 32h8M50 32h8M13 13l6 6M45 45l6 6M13 51l6-6M45 19l6-6" />
    </>
  ),
  plant: (
    <>
      <path {...P} d="M32 56V26" />
      <path {...P} fill={T.lime} d="M32 38c-12 0-18-8-18-16 10 0 18 6 18 16zM32 30c0-10 8-18 18-18 0 10-8 18-18 18z" />
      <path {...P} d="M18 56h28" />
    </>
  ),
  cloud: <path {...P} fill={T.grey} d="M16 46c-7 0-10-5-10-10 0-6 5-10 11-9 1-7 7-12 14-12 8 0 13 5 14 12 7-1 13 4 13 10s-5 9-11 9z" />,
  rain: (
    <>
      <path {...P} fill={T.grey} d="M16 34c-6 0-9-4-9-8 0-5 4-8 9-8 1-6 6-10 12-10 7 0 11 4 12 10 6-1 11 3 11 8s-4 8-9 8z" />
      <path {...P} stroke="#1e7ad6" d="M20 42l-3 8M32 42l-3 8M44 42l-3 8M26 52l-2 6M38 52l-2 6" />
    </>
  ),
  river: (
    <>
      <path {...P} fill={T.lime} d="M4 20l14-10 12 8 14-12 16 12" />
      <path {...P} fill={T.sky} d="M18 58c4-12 0-18 8-24s4-10 10-14l8 2c-6 4-2 10-10 14s-2 12-6 22z" />
    </>
  ),
  ground: (
    <>
      <path {...P} fill={T.sand} d="M4 30h56v26H4z" />
      <path {...P} stroke="#1e7ad6" d="M18 14v24M14 32l4 6 4-6M32 14v30M28 38l4 6 4-6M46 14v24M42 32l4 6 4-6" />
      <path {...P} stroke="#1e7ad6" strokeDasharray="4 4" d="M8 52h48" />
    </>
  ),
  sea: (
    <>
      <path {...P} fill={T.sky} d="M4 30c6-6 10-6 14 0s8 6 14 0 10-6 14 0 8 6 14 0v26H4z" />
      <path {...P} d="M10 44c4-3 8-3 12 0M34 48c4-3 8-3 12 0" />
    </>
  ),
  bin: (
    <>
      <path {...P} fill={T.lime} d="M14 18h36l-4 38H18z" />
      <path {...P} d="M10 18h44M26 10h12v8" />
      <path {...P} d="M26 28l-4 7h8M38 28l4 7h-8M32 42l-4 6h8" />
    </>
  ),
  magnet: (
    <>
      <path {...P} fill={T.rose} d="M16 10v20c0 9 7 16 16 16s16-7 16-16V10h-9v20c0 4-3 7-7 7s-7-3-7-7V10z" />
      <path {...P} d="M16 18h9M39 18h9" />
      <path {...P} d="M22 54l4-4M32 56v-5M42 54l-4-4" />
    </>
  ),
  shredder: (
    <>
      <rect {...P} fill={T.grey} x="8" y="12" width="48" height="20" rx="3" />
      <path {...P} d="M16 22h32" />
      <path {...P} d="M16 38v8M24 38v14M32 38v10M40 38v14M48 38v8" />
    </>
  ),
  furnace: (
    <>
      <path {...P} fill={T.grey} d="M10 58V24l22-14 22 14v34z" />
      <rect {...P} fill="#fff" x="20" y="34" width="24" height="18" rx="2" />
      <path {...P} stroke="#e8590c" fill="#ffd8a8" d="M32 50c-6 0-7-6-4-10 1 3 3 3 3 0 0-3 2-5 4-6-1 4 4 6 3 11-1 3-3 5-6 5z" />
    </>
  ),
  mould: (
    <>
      <path {...P} fill={T.grey} d="M6 36h52v14H6z" />
      <path {...P} fill="#ffd8a8" d="M12 36h12v8H12zM28 36h12v8H28zM44 36h8v8h-8z" />
      <path {...P} d="M30 8h10l-4 10" />
      <path {...P} stroke="#e8590c" d="M36 20v10" />
    </>
  ),
  can: (
    <>
      <path {...P} fill={T.sky} d="M20 12h24v40c0 3-5 5-12 5s-12-2-12-5z" />
      <ellipse {...P} fill="#fff" cx="32" cy="12" rx="12" ry="4" />
      <path {...P} d="M20 24h24M20 40h24" />
    </>
  ),
  shop: (
    <>
      <path {...P} fill={T.rose} d="M8 24l4-12h40l4 12z" />
      <path {...P} d="M8 24c0 4 4 6 8 6s8-2 8-6c0 4 4 6 8 6s8-2 8-6c0 4 4 6 8 6s8-2 8-6" />
      <path {...P} fill={T.butter} d="M12 30v26h40V30" />
      <rect {...P} fill="#fff" x="26" y="40" width="12" height="16" />
    </>
  ),
  roof: (
    <>
      <path {...P} fill={T.rose} d="M6 40l26-20 26 20" />
      <path {...P} fill={T.butter} d="M14 36v20h36V36" />
      <path {...P} stroke="#1e7ad6" d="M14 6l-2 6M26 4l-2 6M38 4l-2 6M50 6l-2 6" />
    </>
  ),
  pipe: (
    <>
      <path {...P} fill={T.grey} d="M4 18h40v10H14v28H4z" />
      <path {...P} stroke="#1e7ad6" d="M24 23h12M9 34v12" />
      <path {...P} d="M44 18v10" />
      <path {...P} stroke="#1e7ad6" d="M50 23h8M54 19l4 4-4 4" />
    </>
  ),
  drain: (
    <>
      <path {...P} fill={T.grey} d="M8 12h20v14h20v26H36V36H8z" />
      <path {...P} d="M22 20l6 0" />
      <path {...P} stroke="#1e7ad6" d="M42 56v4M38 58l4 4 4-4" />
      <circle {...P} fill={T.rose} cx="28" cy="26" r="5" />
    </>
  ),
  tank: (
    <>
      <path {...P} fill={T.sand} d="M4 18h56" />
      <rect {...P} fill="#fff" x="12" y="22" width="40" height="32" rx="6" />
      <path {...P} fill={T.sky} d="M12 36h40v12c0 3-3 6-6 6H18c-3 0-6-3-6-6z" />
      <path {...P} d="M32 8v14" />
    </>
  ),
  pump: (
    <>
      <circle {...P} fill={T.lilac} cx="26" cy="38" r="14" />
      <path {...P} d="M26 38l8-8M18 30l8 8" />
      <path {...P} fill={T.grey} d="M40 34h18v8H40z" />
      <path {...P} d="M26 24V8h12" />
      <path {...P} d="M36 4l4 4-4 4" />
    </>
  ),
  house: (
    <>
      <path {...P} fill={T.rose} d="M6 30L32 10l26 20" />
      <path {...P} fill={T.butter} d="M12 26v30h40V26" />
      <path {...P} d="M22 40h12v-4h6" />
      <path {...P} stroke="#1e7ad6" d="M40 40v6M38 50v4" />
    </>
  ),
  turtle: (
    <>
      <ellipse {...P} fill={T.lime} cx="30" cy="34" rx="18" ry="12" />
      <path {...P} d="M18 30l12 8 12-8M30 22v16" />
      <circle {...P} fill={T.lime} cx="54" cy="30" r="6" />
      <path {...P} d="M16 44l-6 8M42 44l6 8M18 24l-6-6M42 24l4-6M12 36l-6 2" />
    </>
  ),
  eggs: (
    <>
      <path {...P} fill={T.sand} d="M4 40c8-6 18-8 28-8s20 2 28 8v16H4z" />
      <ellipse {...P} fill="#fff" cx="22" cy="42" rx="6" ry="7" />
      <ellipse {...P} fill="#fff" cx="34" cy="40" rx="6" ry="7" />
      <ellipse {...P} fill="#fff" cx="44" cy="46" rx="6" ry="7" />
      <ellipse {...P} fill="#fff" cx="28" cy="50" rx="6" ry="7" />
    </>
  ),
  thermometer: (
    <>
      <path {...P} fill="#fff" d="M26 40V12c0-4 12-4 12 0v28c5 3 6 10 2 14s-12 4-16 0-3-11 2-14z" />
      <circle cx="32" cy="46" r="6" fill="#e8590c" />
      <path {...P} stroke="#e8590c" d="M32 44V22" />
      <path {...P} d="M42 18h6M42 26h4M42 34h6" />
    </>
  ),
  hatchling: (
    <>
      <path {...P} fill={T.sand} d="M4 44c10-4 20-4 30 0s18 4 26 0v14H4z" />
      <path {...P} fill="#fff" d="M8 42c0-6 6-10 10-10l4 4 4-4c4 0 8 4 8 10z" />
      <ellipse {...P} fill={T.lime} cx="44" cy="30" rx="8" ry="5" />
      <circle {...P} fill={T.lime} cx="54" cy="26" r="3" />
      <path {...P} d="M38 34l-3 4M48 34l3 4" />
    </>
  ),
  seaweed: (
    <>
      <path {...P} fill={T.sky} d="M4 10h56v46H4z" stroke="none" />
      <path {...P} stroke="#0f7446" d="M14 56c-4-8 4-12 0-20s4-12 0-18M24 56c4-8-4-12 0-20" />
      <ellipse {...P} fill={T.lime} cx="44" cy="32" rx="11" ry="7" />
      <path {...P} d="M44 26v12M36 30l16 4" />
    </>
  ),
  heart: (
    <>
      <path {...P} fill={T.rose} d="M32 52S10 38 10 24c0-7 5-12 11-12 5 0 9 3 11 7 2-4 6-7 11-7 6 0 11 5 11 12 0 14-22 28-22 28z" />
    </>
  ),
  sort: (
    <>
      <path {...P} fill={T.grey} d="M4 22h56" />
      <rect {...P} fill={T.sky} x="8" y="30" width="14" height="22" />
      <rect {...P} fill={T.butter} x="25" y="30" width="14" height="22" />
      <rect {...P} fill={T.rose} x="42" y="30" width="14" height="22" />
      <path {...P} d="M15 22v6M32 22v6M49 22v6" />
      <path {...P} d="M26 8l6 6 6-6" />
    </>
  ),
  mixer: (
    <>
      <path {...P} fill={T.sky} d="M10 24h44v24c0 5-4 8-8 8H18c-4 0-8-3-8-8z" />
      <path {...P} d="M32 6v36M24 42h16" />
      <path {...P} d="M18 34c4 2 8 2 12 0M36 36c4 2 8 2 12 0" />
    </>
  ),
  bubbles: (
    <>
      <path {...P} fill={T.sky} d="M8 28h48v24c0 3-2 6-6 6H14c-4 0-6-3-6-6z" />
      <circle {...P} cx="20" cy="44" r="4" />
      <circle {...P} cx="32" cy="36" r="5" />
      <circle {...P} cx="44" cy="46" r="3" />
      <path {...P} d="M18 20h28M26 14h12" />
    </>
  ),
  paperroll: (
    <>
      <ellipse {...P} fill="#fff" cx="16" cy="32" rx="8" ry="16" />
      <path {...P} fill="#fff" d="M16 16h32v32H16" />
      <ellipse {...P} cx="16" cy="32" rx="3" ry="6" />
      <path {...P} d="M48 16c4 0 8 7 8 16s-4 16-8 16" />
    </>
  ),
  flower: (
    <>
      <circle {...P} fill={T.butter} cx="20" cy="38" r="5" />
      <path {...P} fill={T.rose} d="M20 33c-2-8 6-8 4-1M25 38c8-2 8 6 1 4M20 43c2 8-6 8-4 1M15 38c-8 2-8-6-1-4" />
      <path {...P} d="M20 44v14" />
      <ellipse {...P} fill={T.butter} cx="44" cy="20" rx="8" ry="5" />
      <path {...P} d="M40 16v8M44 15v10M48 16v8" />
      <path {...P} fill={T.sky} d="M42 15c-2-6 4-8 4-2M46 15c2-6 8-4 4 0" />
    </>
  ),
  hive: (
    <>
      <path {...P} fill={T.butter} d="M14 22c0-8 8-14 18-14s18 6 18 14z" />
      <path {...P} fill={T.butter} d="M10 22h44v10H10zM12 32h40v10H12zM14 42h36v12H14z" />
      <path {...P} fill="#fff" d="M28 54v-6c0-2 8-2 8 0v6" />
    </>
  ),
  honeycomb: (
    <>
      <path {...P} fill={T.butter} d="M20 12l8 5v9l-8 5-8-5v-9zM36 12l8 5v9l-8 5-8-5v-9zM28 26l8 5v9l-8 5-8-5v-9zM44 26l8 5v9l-8 5-8-5v-9zM12 26l8 5v9l-8 5-8-5v-9z" />
      <path {...P} d="M10 52h44" />
    </>
  ),
  smoke: (
    <>
      <path {...P} fill={T.grey} d="M16 30h20v24H16z" />
      <path {...P} d="M36 36h10l6 6" />
      <path {...P} d="M20 30v-6h12v6" />
      <path {...P} stroke="#8a8894" d="M26 20c-4-4 4-6 0-10M34 16c4-4 10-2 12-8" />
    </>
  ),
  knife: (
    <>
      <rect {...P} fill={T.butter} x="8" y="34" width="48" height="20" rx="2" />
      <path {...P} d="M8 40h48" />
      <path {...P} fill="#fff" d="M14 30l30-12h8v6L20 34z" />
      <path {...P} stroke="#e8590c" d="M24 12c-2-2 2-4 0-6M32 10c-2-2 2-4 0-6" />
    </>
  ),
  spinner: (
    <>
      <path {...P} fill={T.grey} d="M12 18h40v34c0 3-3 6-6 6H18c-3 0-6-3-6-6z" />
      <path {...P} d="M32 6v12" />
      <path {...P} d="M20 34c0-8 6-12 12-12s12 4 12 12-6 12-12 12" />
      <path {...P} d="M28 42l4 4-4 4" />
    </>
  ),
  jar: (
    <>
      <rect {...P} fill={T.grey} x="20" y="8" width="24" height="8" rx="2" />
      <path {...P} fill="#ffd36e" d="M18 16h28v36c0 3-3 6-6 6H24c-3 0-6-3-6-6z" />
      <rect {...P} fill="#fff" x="22" y="28" width="20" height="12" />
    </>
  ),
  filter: (
    <>
      <path {...P} fill="#fff" d="M14 10h36v44H14z" />
      <path {...P} fill={T.sand} d="M14 26h36v10H14z" />
      <path {...P} fill="#d9d0bb" d="M14 36h36v10H14z" />
      <path {...P} stroke="#1e7ad6" d="M32 4v14M28 14l4 4 4-4M32 50v10" />
    </>
  ),
  membrane: (
    <>
      <rect {...P} fill="#fff" x="6" y="14" width="52" height="36" rx="4" />
      <path {...P} strokeDasharray="3 3" d="M32 14v36" />
      <circle cx="18" cy="26" r="2.5" fill={INK} />
      <circle cx="22" cy="36" r="2.5" fill={INK} />
      <circle cx="14" cy="42" r="2.5" fill={INK} />
      <path {...P} stroke="#1e7ad6" d="M38 28h14M38 38h14M48 24l4 4-4 4M48 34l4 4-4 4" />
    </>
  ),
  outlet: (
    <>
      <path {...P} fill={T.sky} d="M4 40c6-4 10-4 14 0s8 4 14 0 10-4 14 0 8 4 14 0v18H4z" />
      <path {...P} fill={T.grey} d="M8 10h30v8H16v18H8z" />
      <path {...P} d="M12 40v-2" />
      <path {...P} stroke="#646370" d="M42 14h12M50 10l4 4-4 4" />
    </>
  ),
  drop: (
    <>
      <path {...P} fill={T.sky} d="M32 8C26 20 16 28 16 40a16 16 0 0 0 32 0c0-12-10-20-16-32z" />
      <path {...P} d="M24 42c0 5 4 8 8 8" />
    </>
  ),
  larva: (
    <>
      <path {...P} fill={T.sky} d="M4 16h56v40H4z" stroke="none" />
      <path {...P} stroke="#1e7ad6" d="M4 16h56" />
      <path {...P} fill={T.grey} d="M26 22c-4 6-4 14 0 20s4 10 2 14" />
      <path {...P} d="M26 22l-6-8" />
      <ellipse {...P} fill={T.grey} cx="28" cy="26" rx="5" ry="4" />
    </>
  ),
  pupa: (
    <>
      <path {...P} fill={T.sky} d="M4 30h56v26H4z" stroke="none" />
      <path {...P} stroke="#1e7ad6" d="M4 30h56" />
      <path {...P} fill={T.grey} d="M24 28c0-8 6-12 12-12 6 0 10 6 8 12-2 8-8 10-12 18-2-6-8-10-8-18z" />
      <path {...P} d="M38 18l4-6M42 20l6-4" />
    </>
  ),
  mosquito: (
    <>
      <ellipse {...P} fill={T.grey} cx="30" cy="34" rx="14" ry="4" transform="rotate(-15 30 34)" />
      <circle {...P} fill={T.grey} cx="48" cy="28" r="4" />
      <path {...P} d="M51 29l9 3" />
      <path {...P} fill={T.sky} d="M30 30c-6-10-2-18 4-20 2 6 0 14-4 20zM34 30c4-10 12-14 16-12-2 6-8 11-16 12z" />
      <path {...P} d="M24 38l-6 14M30 37l-2 16M36 35l4 16" />
    </>
  ),
  heap: (
    <>
      <path {...P} fill="#c7a86a" d="M4 54c6-16 14-28 28-28s22 12 28 28z" />
      <path {...P} d="M16 44l4-2M28 38l4 2M40 44l4-2M24 50l4-2" />
      <path {...P} stroke="#8a8894" d="M24 20c-4-4 4-6 0-10M36 20c-4-4 4-6 0-10" />
    </>
  ),
  field: (
    <>
      <path {...P} fill="#c7a86a" d="M4 40h56v16H4z" />
      <path {...P} d="M4 46h56M4 52h56" />
      <path {...P} fill={T.lime} d="M14 40c0-8 4-12 6-14 2 2 6 6 6 14M34 40c0-8 4-12 6-14 2 2 6 6 6 14" />
      <circle {...P} fill={T.butter} cx="50" cy="14" r="6" />
    </>
  ),
  bowl: (
    <>
      <path {...P} fill={T.sky} d="M8 30h48c0 14-10 24-24 24S8 44 8 30z" />
      <path {...P} d="M18 26c2-4 4-4 6 0M30 24c2-4 4-4 6 0M42 26c2-4 4-4 6 0" />
      <ellipse cx="22" cy="22" rx="2" ry="1.5" fill={INK} />
      <ellipse cx="34" cy="20" rx="2" ry="1.5" fill={INK} />
      <ellipse cx="44" cy="22" rx="2" ry="1.5" fill={INK} />
    </>
  ),
  grinder: (
    <>
      <ellipse {...P} fill={T.grey} cx="32" cy="24" rx="24" ry="8" />
      <path {...P} fill={T.grey} d="M8 24v12c0 4 11 8 24 8s24-4 24-8V24" />
      <path {...P} d="M44 22l12-10" />
      <path {...P} fill={T.sky} d="M24 48h16l-4 8h-8z" />
    </>
  ),
  stick: (
    <>
      <path {...P} fill="#fff" d="M10 40c8-10 36-10 44 0-8 6-36 6-44 0z" />
      <path {...P} stroke="#b58200" strokeWidth="4" d="M6 26h52" />
      <path {...P} d="M18 28c2 4 6 8 14 8s12-4 14-8" />
    </>
  ),
  rack: (
    <>
      <circle {...P} fill={T.butter} cx="50" cy="12" r="6" />
      <path {...P} fill={T.sand} d="M6 26h44l-6 16H0z" transform="translate(4 0)" />
      <path {...P} d="M14 30h34M12 36h34" />
      <path {...P} d="M10 42v14M46 42v14" />
    </>
  ),
  flame: (
    <>
      <path {...P} fill="#ffd8a8" stroke="#e8590c" d="M32 58c-12 0-16-12-8-22 2 6 6 6 6 0 0-8 4-14 10-18-2 10 10 14 8 28-1 8-8 12-16 12z" />
      <path {...P} d="M14 58h36" />
    </>
  ),
  brush: (
    <>
      <path {...P} fill={"#efe0c8"} d="M40 6l10 10-18 18-10-10z" />
      <path {...P} fill={"#7a2a1f"} d="M22 24l10 10-6 6c-4 4-12 6-18 10 4-6 6-14 10-18z" />
    </>
  ),
  lathe: (
    <>
      <path {...P} fill={"#efe0c8"} d="M20 22h24v20H20z" />
      <path {...P} d="M8 32h12M44 32h12M6 50h52M14 42v8M50 42v8M26 22v20M32 22v20M38 22v20" />
    </>
  ),
  check: (
    <>
      <circle {...P} fill={"#fff"} cx="28" cy="28" r="16" />
      <path {...P} d="M40 40l14 14M21 28l5 5 9-10" />
    </>
  ),
  polish: (
    <>
      <path {...P} fill={"#7a2a1f"} d="M10 30h44c0 14-10 22-22 22S10 44 10 30z" />
      <path {...P} d="M44 8v10M39 13h10M54 20v6M51 23h6M18 36c2 6 6 9 10 10" />
    </>
  ),
  layers: (
    <>
      <path {...P} fill={T.lime} d="M6 14h52v10H6z" />
      <path {...P} fill={"#efe0c8"} d="M6 24h52v14H6z" />
      <path {...P} fill={"#d9d2c6"} d="M6 38h52v14H6z" />
      <path {...P} d="M20 18v24M32 18v28M44 18v22M17 39l3 4 3-4M29 43l3 4 3-4M41 37l3 4 3-4" />
    </>
  ),
  hills: (
    <>
      <path {...P} fill={T.lime} d="M2 54l18-28 12 14 10-18 20 32z" />
      <path {...P} d="M16 32l4 6 4-4M38 28l4 4 3-3" />
    </>
  ),
  spring: (
    <>
      <path {...P} fill={"#d9d2c6"} d="M4 30h56v28H4z" />
      <path {...P} fill={T.sky} d="M24 30c0-10 16-10 16 0" />
      <path {...P} d="M32 30V14M26 18c2-4 10-4 12 0" />
    </>
  ),
  bolt: (
    <>
      <path {...P} fill={"#fff2b8"} d="M36 6L16 36h14l-4 22 22-32H34z" />
    </>
  ),
  bag: (
    <>
      <path {...P} fill={T.grey} d="M18 18h28l4 38H14z" />
      <path {...P} d="M18 18l6-8h16l6 8M24 30h16M24 37h16" />
    </>
  ),
  step: <circle {...P} fill={T.grey} cx="32" cy="32" r="16" />,
};

/** Draws one icon at (x, y), size s. */
export function IconAt({ name, x, y, s }: { name: ProcessIcon; x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s / 64})`} aria-hidden="true">
      {ICONS[name] ?? ICONS.step}
    </g>
  );
}

/** True when `name` is one of the drawings above. */
export const isProcessIcon = (name: string | undefined): name is ProcessIcon => !!name && name in ICONS;
