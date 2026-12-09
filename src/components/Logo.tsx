import Link from "next/link";

/** The A* mark on its own: an ink tile with a bold "A" and a star-yellow star. */
export function LogoMark({ size = 38, light = false }: { size?: number; light?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <rect x="1" y="1" width="38" height="38" rx="11" fill={light ? "#ffffff" : "#121117"} />
      <path d="M8.6 31 16.4 9.5h5.1L29.3 31h-5.2l-1.7-5H15.5l-1.7 5H8.6Zm8.3-9.1h4.1l-2-6.3-2.1 6.3Z" fill={light ? "#121117" : "#ffffff"} />
      <path
        d="m31.2 5.2 1.35 2.9 3.15.37-2.33 2.15.62 3.12-2.79-1.57-2.79 1.57.62-3.12-2.33-2.15 3.15-.37 1.35-2.9Z"
        fill="#ffc629"
        stroke={light ? "#ffffff" : "#121117"}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** "A* English" logo. "light" is for dark backgrounds. */
export default function Logo({ href = "/", light = false }: { href?: string; light?: boolean }) {
  return (
    <Link href={href} className="group flex items-center gap-2" aria-label="Aenglish home">
      <span className="transition group-hover:-rotate-3">
        <LogoMark light={light} />
      </span>
      <span className={`font-display text-[21px] leading-none font-extrabold tracking-[-0.03em] ${light ? "text-white" : "text-ink"}`}>
        A<span className="relative -top-[0.45em] mx-[1px] text-[0.7em] text-tang-500">★</span> English
      </span>
    </Link>
  );
}
