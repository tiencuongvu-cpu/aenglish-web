/**
 * Small in-memory rate limiter for public forms (sign in, sign up, contact, trial, password reset).
 * One server process, so a Map is enough; it resets when the server restarts. The key is usually
 * "<form>:<visitor IP>", read from the proxy's X-Forwarded-For header.
 */
import { headers } from "next/headers";

type Hit = { count: number; reset: number };
const buckets = new Map<string, Hit>();

/** Returns true when the action may go ahead, false when this key has used up its tries in the window. */
export function allow(key: string, max: number, windowMs: number, now = Date.now()): boolean {
  const hit = buckets.get(key);
  if (!hit || hit.reset <= now) {
    buckets.set(key, { count: 1, reset: now + windowMs });
    if (buckets.size > 5000) {
      for (const [k, v] of buckets) if (v.reset <= now) buckets.delete(k);
    }
    return true;
  }
  if (hit.count >= max) return false;
  hit.count++;
  return true;
}

/** The visitor's IP address as Hostinger's proxy passes it on ("unknown" when there is none). */
export async function visitorIp(): Promise<string> {
  const h = await headers();
  const fwd = h.get("x-forwarded-for")?.split(",")[0]?.trim();
  return (fwd || h.get("x-real-ip") || "unknown").slice(0, 64);
}

/** allow() for a form, keyed by the visitor's IP. */
export async function allowForm(form: string, max: number, windowMs: number): Promise<boolean> {
  return allow(`${form}:${await visitorIp()}`, max, windowMs);
}

export const MINUTE = 60_000;
export const HOUR = 3_600_000;
