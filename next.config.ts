import type { NextConfig } from "next";

// Security headers for every page (added 15 Dec 2026 before go-live). The Content-Security-Policy says
// which sites the browser may load code, pictures, sound and frames from: our own site, Supabase (sign-in,
// uploads) and YouTube's no-cookie player for class videos. Next.js needs 'unsafe-inline' for its own
// small inline scripts; 'unsafe-eval' only on a developer's computer.
const SUPABASE = "https://*.supabase.co";
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "production" ? "" : " 'unsafe-eval'"}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  `media-src 'self' blob: data: ${SUPABASE}`,
  `connect-src 'self' ${SUPABASE} wss://*.supabase.co`,
  "frame-src https://www.youtube-nocookie.com https://www.youtube.com",
  "worker-src 'self' blob:",
  "frame-ancestors 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");
const SECURITY_HEADERS = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // The microphone is needed for Speaking practice and Pig Talk; nothing else.
  { key: "Permissions-Policy", value: "camera=(), microphone=(self), geolocation=(), payment=(), usb=()" },
];

// One name per build, so the installed app can tell that the website has been updated (AppShell). Kept in
// process.env because Next.js reads this file again in its build workers, which must get the same name.
process.env.NEXT_PUBLIC_BUILD ??= Date.now().toString(36);

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Always written into the browser code (empty on the live site), so the build can leave the
  // demo data out of the JavaScript that phones download.
  env: { NEXT_PUBLIC_DEMO_MODE: process.env.NEXT_PUBLIC_DEMO_MODE ?? "", NEXT_PUBLIC_BUILD: process.env.NEXT_PUBLIC_BUILD },
  // preloadEntriesOnStart off: loading every page's code before answering kept visitors waiting about 5 s after each update of
  // the site (2 Jan 2027). src/lib/ops/warm.ts loads it bit by bit instead, once the server is already answering.
  // Admin "Add an IELTS question" sends up to 3 photos (shrunk in the browser) to a server action.
  experimental: { serverActions: { bodySizeLimit: "6mb" }, preloadEntriesOnStart: false },
  // Plain /library (no filter or search) is served from the ready-made /lesson-index page.
  async rewrites() {
    const none = (key: string) => ({ type: "query" as const, key });
    return {
      beforeFiles: [
        { source: "/library", destination: "/lesson-index", missing: [none("type"), none("level"), none("topic"), none("q")] },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  // Sound files and book covers rarely change: let phones keep them, so a second visit doesn't download them again.
  async headers() {
    const keep = (days: number) => [{ key: "Cache-Control", value: `public, max-age=${days * 86400}, stale-while-revalidate=${days * 86400}` }];
    return [
      { source: "/:path*", headers: SECURITY_HEADERS },
      { source: "/voice/:path*", headers: keep(30) },
      { source: "/listening/:path*", headers: keep(7) },
      { source: "/book/:path*", headers: keep(7) },
      { source: "/academic-listening/:path*", headers: keep(7) },
      { source: "/icons/:path*", headers: keep(30) },
      { source: "/android/:path*", headers: [...keep(0), { key: "Content-Type", value: "application/vnd.android.package-archive" }] },
      { source: "/tv/:path*", headers: keep(1) },
    ];
  },
  // Old Vietnamese addresses keep working and point to the new English pages.
  async redirects() {
    return [
      // AnDSAT (Digital SAT) is a static site in public/andsat until it has its own domain.
      { source: "/andsat", destination: "/andsat/index.html", permanent: false },
      { source: "/dang-nhap", destination: "/login", permanent: true },
      { source: "/hoc-vien", destination: "/join", permanent: true },
      { source: "/giao-vien", destination: "/teach", permanent: true },
      { source: "/news-lessons", destination: "/library?type=news", permanent: true },
      // Study tips have their own page with skill, question-type and course filters.
      { source: "/library", has: [{ type: "query", key: "type", value: "blog" }], destination: "/tips", permanent: true },
      { source: "/tin-tuc", destination: "/library", permanent: true },
      { source: "/tin-tuc/:slug", destination: "/library/:slug", permanent: true },
      { source: "/quan-tri", destination: "/admin", permanent: true },
      { source: "/teacher/bai-viet", destination: "/teacher/posts", permanent: true },
      { source: "/teacher/cho-duyet", destination: "/pending", permanent: true },
    ];
  },
};

export default nextConfig;
