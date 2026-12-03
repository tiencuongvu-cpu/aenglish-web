import Link from "next/link";

export default function Logo({ href = "/", light = false }: { href?: string; light?: boolean }) {
  return (
    <Link href={href} className="flex items-center gap-2.5" aria-label="An English – trang chủ">
      <svg width="38" height="38" viewBox="0 0 38 38" aria-hidden="true">
        <rect width="38" height="38" rx="12" fill={light ? "#ffffff" : "#2453e6"} />
        <path d="M10 27 16.9 10.5h4.2L28 27h-4.2l-1.5-3.8h-6.6L14.2 27H10Zm7-7h4.1L19 14.4l-2 5.6Z" fill={light ? "#2453e6" : "#fff"} />
        <circle cx="30.5" cy="8" r="4" fill="#ffd43b" stroke={light ? "#ffffff" : "#2453e6"} strokeWidth="1.5" />
      </svg>
      <span className={`font-display text-[19px] font-semibold tracking-tight ${light ? "text-white" : "text-ink"}`}>
        An <span className={light ? "text-sun-400" : "text-brand-600"}>English</span>
      </span>
    </Link>
  );
}
