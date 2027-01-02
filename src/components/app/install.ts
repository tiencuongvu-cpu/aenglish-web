/** Small browser helpers shared by AppShell and the Get the app page. */

type InstallEvent = Event & { prompt: () => Promise<{ outcome: "accepted" | "dismissed" }> };
type Early = Window & { __bip?: Event };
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
  // Sent before this code was ready: the small script in the root layout kept it.
  const early = (window as Early).__bip;
  if (early && !saved) keep(early);
  delete (window as Early).__bip;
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
/** Opens the browser's own install window. null = the browser has not offered one. */
export async function askInstall(): Promise<"accepted" | "dismissed" | null> {
  const e = saved;
  if (!e) return null;
  saved = null; // the browser allows each event to be used once
  const { outcome } = await e.prompt();
  window.dispatchEvent(new Event(CHANGED));
  return outcome;
}

/**
 * For an install button that is always there. Chrome and Edge offer their own window only after a click and 30 seconds on
 * the site, and never while another app of this address is installed (ADSAT lies inside Aenglish's address). Then try
 * navigator.install (Chrome and Edge 158, computers), and otherwise answer "guide": show the steps in the menu.
 */
export async function installNow(): Promise<"done" | "cancelled" | "guide"> {
  if (saved) return (await askInstall()) === "accepted" ? "done" : "cancelled";
  const nav = navigator as Navigator & { install?: () => Promise<unknown> };
  if (typeof nav.install !== "function") return "guide";
  try {
    await nav.install();
    return "done";
  } catch (e) {
    return (e as Error).name === "AbortError" ? "cancelled" : "guide";
  }
}

export type Browser = "edge" | "chrome" | "safari" | "other";
export function thisBrowser(): Browser {
  const ua = navigator.userAgent;
  if (/Edg(A|iOS)?\//.test(ua)) return "edge";
  if (/OPR\/|SamsungBrowser|Firefox|FxiOS|coc_coc|UCBrowser|YaBrowser/i.test(ua)) return "other";
  if (/Chrome\/|CriOS/.test(ua)) return "chrome";
  return /Safari\//.test(ua) ? "safari" : "other";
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
