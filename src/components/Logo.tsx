import Link from "next/link";

export default function Logo({ href = "/", light = false }: { href?: string; light?: boolean }) {
  return (
    <Link href={href} className="flex items-center gap-2.5" aria-label="An English – trang chủ">
      <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
        <rect width="36" height="36" rx="8" fill={light ? "#ffffff" : "#0b1f45"} />
        <path d="M9.5 25 16 9.5h4L26.5 25h-4l-1.4-3.6h-6.2L13.5 25h-4Zm6.6-6.7h3.8L18 13.2l-1.9 5.1Z" fill={light ? "#0b1f45" : "#fff"} />
        <rect x="7" y="28.5" width="5.5" height="2.5" fill="#17a865" />
        <rect x="12.5" y="28.5" width="5.5" height="2.5" fill="#009fb0" />
        <rect x="18" y="28.5" width="5.5" height="2.5" fill="#2a6fdb" />
        <rect x="23.5" y="28.5" width="5.5" height="2.5" fill="#e2337a" />
      </svg>
      <span className={`font-display text-xl font-semibold tracking-tight ${light ? "text-white" : "text-navy"}`}>
        An English
      </span>
    </Link>
  );
}
