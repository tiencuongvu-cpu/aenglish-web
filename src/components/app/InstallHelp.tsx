"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { askInstall, canInstall, inApp, inChatApp, installNow, onInstallChange, thisBrowser, thisDevice, type Browser, type Device } from "./install";

const NAME: Record<Device, string> = { android: "Android phone or tablet", iphone: "iPhone", ipad: "iPad", mac: "Mac", windows: "computer" };
const TARGET: Record<Device, string> = { android: "android", iphone: "iphone", ipad: "iphone", mac: "mac", windows: "windows" };
const PAGE = "https://aenglish.online/get-app";

type Here = { device: Device | null; browser: Browser; app: boolean; chat: boolean; win: boolean };
function useHere() {
  const [s, setS] = useState<Here | null>(null);
  useEffect(() => setS({ device: thisDevice(), browser: thisBrowser(), app: inApp(), chat: inChatApp(), win: /Windows/.test(navigator.userAgent) }), []);
  return s;
}

/** Can this browser install the app from a button? Chrome and Edge on Android and on every computer. */
const hasButton = (s: Here) => (s.browser === "chrome" || s.browser === "edge") && (s.device === "android" || s.device === "mac" || s.device === "windows");

function CopyLink() {
  const [done, setDone] = useState<boolean | null>(null);
  return (
    <button
      type="button"
      className="btn btn-ghost"
      onClick={() => navigator.clipboard.writeText(PAGE).then(() => setDone(true), () => setDone(false))}
      data-copy-link
    >
      {done ? "Link copied" : done === false ? "aenglish.online/get-app" : "Copy the link"}
    </button>
  );
}

const openInChrome = `intent://aenglish.online/get-app#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(PAGE)};end`;

/** What to do by hand, in the words of the browser's own menu. */
function Guide({ s }: { s: Here }) {
  const where = s.device === "android" ? "on your home screen" : s.device === "mac" ? "in Launchpad or Spotlight" : "in the Start menu or app list";
  return (
    <div role="status" className="mt-4 max-w-xl rounded-xl border-2 border-ink bg-white p-4 text-left text-ink" data-install-guide>
      <p className="font-extrabold">Your browser wants you to install it from its menu:</p>
      <ol className="mt-2 list-decimal space-y-1 pl-5 font-semibold">
        {s.device === "android" ? (
          <>
            <li>Tap <b>⋮</b> at the top of Chrome.</li>
            <li>Tap <b>Add to home screen</b>, then <b>Install</b>.</li>
          </>
        ) : s.browser === "edge" ? (
          <>
            <li>Click <b>⋯</b> at the top right.</li>
            <li>Choose <b>More tools</b>, <b>Apps</b>, then <b>Install this site as an app</b>.</li>
            <li>Click <b>Install</b>.</li>
          </>
        ) : (
          <>
            <li>Click <b>⋮</b> at the top right.</li>
            <li>Choose <b>Cast, save and share</b>, then <b>Install page as app</b>.</li>
            <li>Click <b>Install</b>.</li>
          </>
        )}
      </ol>
      <p className="mt-3 text-sm text-mute">Do you see “Open in Aenglish” instead? Then the app is already installed: look for Aenglish {where}.</p>
    </div>
  );
}

/** One button that is always there in Chrome and Edge: the browser's own window if it offers one, otherwise the steps. */
function OneButton({ s, big }: { s: Here; big?: boolean }) {
  const [state, setState] = useState<"" | "busy" | "done" | "cancelled" | "guide">("");
  useEffect(() => {
    const ok = () => setState("done");
    window.addEventListener("appinstalled", ok);
    return () => window.removeEventListener("appinstalled", ok);
  }, []);
  if (state === "done")
    return (
      <p role="status" className={`${big ? "mt-7" : "mt-5"} max-w-xl rounded-xl border-2 border-ink bg-white p-4 font-bold text-ink`} data-installed>
        ✓ Aenglish is installing. In a moment you will find it {s.device === "android" ? "on your home screen" : s.device === "mac" ? "in Launchpad" : "on your desktop or in the Start menu"}.
      </p>
    );
  return (
    <div className={big ? "mt-7" : "mt-5"}>
      <button
        type="button"
        className={`btn btn-accent ${big ? "btn-lg" : ""}`}
        disabled={state === "busy"}
        onClick={() => {
          setState("busy");
          installNow().then(setState, () => setState("guide"));
        }}
        data-install-here
      >
        Install on this {NAME[s.device!]}
      </button>
      {state === "cancelled" && <p role="status" className="mt-2 text-sm font-semibold">Not installed yet. Press the button again when you are ready.</p>}
      {state === "guide" && <Guide s={s} />}
    </div>
  );
}

/** Under the page title: what to do on the device the visitor is holding now. */
export function YourDevice() {
  const s = useHere();
  if (s?.app) return <p className="mt-7 font-bold text-lime-300" data-in-app>✓ You are using the Aenglish app now.</p>;
  if (s?.chat)
    return (
      <div className="mt-7 max-w-xl rounded-xl bg-white p-4 font-semibold text-ink" data-chat-app>
        <p>You opened this page inside another app, which can&apos;t install anything. Open its menu (⋯ or ⋮) and choose “Open in browser”, or copy the link and paste it into {s.device === "android" ? "Chrome" : "Safari"}.</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {s.device === "android" && <a href={openInChrome} className="btn btn-accent" data-open-chrome>Open in Chrome</a>}
          <CopyLink />
        </div>
      </div>
    );
  if (s && hasButton(s)) return <OneButton s={s} big />;
  // Firefox, Cốc Cốc, Opera… can't install it well: go on in a browser the device already has.
  if (s?.browser === "other" && (s.win || s.device === "android"))
    return (
      <div className="mt-7 max-w-xl rounded-xl bg-white p-4 font-semibold text-ink" data-other-browser>
        <p>Install Aenglish from {s.win ? "Microsoft Edge (it is already on your computer) or Chrome" : "Chrome"}. Your other browser stays as it is.</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <a href={s.win ? `microsoft-edge:${PAGE}` : openInChrome} className="btn btn-accent" data-open-other>{s.win ? "Open in Edge" : "Open in Chrome"}</a>
          <CopyLink />
        </div>
      </div>
    );
  return (
    <a href={`#${s?.device ? TARGET[s.device] : "android"}`} className="btn btn-accent btn-lg mt-7" data-your-device>
      {s?.device ? `Install on this ${NAME[s.device]}` : "See how to install"}
    </a>
  );
}

/** The same button inside the card of one kind of device; nothing on other devices. */
export function InstallHere({ on }: { on: Device }) {
  const s = useHere();
  return s && s.device === on && !s.app && !s.chat && hasButton(s) ? <OneButton s={s} /> : null;
}

/** "Install now": only shown when Chrome or Edge offers its own one-tap install. */
export function InstallButton({ label = "Install now" }: { label?: string }) {
  const ready = useSyncExternalStore(onInstallChange, canInstall, () => false);
  if (!ready) return null;
  return (
    <button type="button" className="btn btn-blue mt-4" onClick={() => void askInstall()} data-install-now>
      {label}
    </button>
  );
}
