import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Always written into the browser code (empty on the live site), so the build can leave the
  // demo data out of the JavaScript that phones download.
  env: { NEXT_PUBLIC_DEMO_MODE: process.env.NEXT_PUBLIC_DEMO_MODE ?? "" },
  // Admin "Add an IELTS question" sends up to 3 photos (shrunk in the browser) to a server action.
  experimental: { serverActions: { bodySizeLimit: "6mb" } },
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
  // Old Vietnamese addresses keep working and point to the new English pages.
  async redirects() {
    return [
      { source: "/dang-nhap", destination: "/login", permanent: true },
      { source: "/hoc-vien", destination: "/join", permanent: true },
      { source: "/giao-vien", destination: "/teach", permanent: true },
      { source: "/tin-tuc", destination: "/library", permanent: true },
      { source: "/tin-tuc/:slug", destination: "/library/:slug", permanent: true },
      { source: "/quan-tri", destination: "/admin", permanent: true },
      { source: "/teacher/bai-viet", destination: "/teacher/posts", permanent: true },
      { source: "/teacher/cho-duyet", destination: "/pending", permanent: true },
    ];
  },
};

export default nextConfig;
