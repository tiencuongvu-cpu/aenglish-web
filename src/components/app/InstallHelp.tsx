"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { askInstall, canInstall, inApp, inChatApp, onInstallChange, thisDevice, type Device } from "./install";

const NAME: Record<Device, string> = { android: "Android phone or tablet", iphone: "iPhone", ipad: "iPad", mac: "Mac", windows: "computer" };
const TARGET: Record<Device, string> = { android: "android", iphone: "iphone", ipad: "iphone", mac: "mac", windows: "windows" };

/** The line under the page title: what to do on the device the visitor is holding now. */
export function YourDevice() {
  const [s, setS] = useState<{ device: Device | null; app: boolean; chat: boolean } | null>(null);
  useEffect(() => setS({ device: thisDevice(), app: inApp(), chat: inChatApp() }), []);
  if (s?.app) return <p className="mt-7 font-bold text-lime-300" data-in-app>✓ You are using the Aenglish app now.</p>;
  if (s?.chat)
    return (
      <p className="mt-7 max-w-xl rounded-xl bg-white p-4 font-semibold text-ink" data-chat-app>
        You opened this page inside another app, which can&apos;t install anything. Open its menu (⋯ or ⋮), choose “Open in browser”, then come back here in {s.device === "android" ? "Chrome" : "Safari"}.
      </p>
    );
  return (
    <a href={`#${s?.device ? TARGET[s.device] : "android"}`} className="btn btn-accent btn-lg mt-7" data-your-device>
      {s?.device ? `Install on this ${NAME[s.device]}` : "See how to install"}
    </a>
  );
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
