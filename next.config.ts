import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
