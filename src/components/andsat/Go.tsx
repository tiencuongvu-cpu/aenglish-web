"use client";

import { useEffect } from "react";

/**
 * Already signed in: open the dashboard with a full page load. A server redirect() here also ran right after signing in
 * (the sign-in page is drawn again once the session cookie is set) and then often left an empty screen.
 */
export default function Go({ to }: { to: string }) {
  useEffect(() => { location.replace(to); }, [to]);
  return <main lang="vi" className="container-x py-16"><a href={to} className="btn">Mở trang của bạn</a></main>;
}
