"use client";

import { useState } from "react";

/** Copies a link or a message, to paste into Zalo or an email. */
export default function Copy({ text, label = "Chép", className = "btn-soft" }: { text: string; label?: string; className?: string }) {
  const [done, setDone] = useState(false);
  return <button type="button" className={className} onClick={() => navigator.clipboard.writeText(text).then(() => { setDone(true); setTimeout(() => setDone(false), 2000); })}>{done ? "Đã chép" : label}</button>;
}
