/** Small browser helpers shared by AppShell and the Get the app page. */

type InstallEvent = Event & { prompt: () => Promise<{ outcome: "accepted" | "dismissed" }> };
let saved: InstallEvent | null = null;
const CHANGED = "aenglish-install-change";

/** True inside the installed app: Android file, home-screen app, Mac Dock app or desktop app. */
export function inApp() {
  return ["standalone", "minimal-ui", "fullscreen"].some((m) => window.matchMedia(`(display-mode: ${m})`).matches) || (navigator as { standalone?: boolean }).standalone === true;
}

/** Chrome and Edge say once, on any page, that the site can be installed: keep that for the Install button. */
export function catchInstallPrompt() {
  const keep = (e: Event) => {
    saved = e as InstallEvent;
    window.dispatchEvent(new Event(CHANGED));
  };
  const clear = () => {
    saved = null;
    window.dispatchEvent(new Event(CHANGED));
  };
  window.addEventListener("beforeinstallprompt", keep);
  window.addEventListener("appinstalled", clear);
  return () => {
    window.removeEventListener("beforeinstallprompt", keep);
    window.removeEventListener("appinstalled", clear);
  };
}

export const canInstall = () => saved !== null;
export function onInstallChange(cb: () => void) {
  window.addEventListener(CHANGED, cb);
  return () => window.removeEventListener(CHANGED, cb);
}
export async function askInstall() {
  const e = saved;
  if (!e) return;
  saved = null; // the browser allows each event to be used once
  await e.prompt();
  window.dispatchEvent(new Event(CHANGED));
}

export type Device = "android" | "iphone" | "ipad" | "mac" | "windows";
export function thisDevice(): Device | null {
  const ua = navigator.userAgent;
  if (/Android/i.test(ua)) return "android";
  if (/iPhone|iPod/i.test(ua)) return "iphone";
  // iPads call themselves Macs; a Mac has no touch screen
  if (/iPad/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1)) return "ipad";
  if (/Macintosh/i.test(ua)) return "mac";
  if (/Windows|CrOS|Linux/i.test(ua)) return "windows";
  return null;
}
/** Links opened inside Zalo, Facebook, Messenger, Instagram or TikTok can't install anything. */
export const inChatApp = () => /Zalo|FBAN|FBAV|FB_IAB|Messenger|Instagram|TikTok|musical_ly|Line\//i.test(navigator.userAgent);
