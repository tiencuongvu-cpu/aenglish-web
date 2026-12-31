"use client";

import { useEffect, useState } from "react";
import { inApp, inChatApp, thisDevice, type Device } from "@/components/app/install";

const NAME: Record<Device, string> = { android: "điện thoại Android", iphone: "iPhone", ipad: "iPad", mac: "máy Mac", windows: "máy tính" };
const TO: Record<Device, string> = { android: "android", iphone: "iphone", ipad: "iphone", mac: "mac", windows: "windows" };

/** The button under the title of the install page: the steps for the device in the visitor's hand. */
export default function DeviceHint() {
  const [s, setS] = useState<{ device: Device | null; app: boolean; chat: boolean } | null>(null);
  useEffect(() => setS({ device: thisDevice(), app: inApp(), chat: inChatApp() }), []);
  if (s?.app) return <p className="mt-7 font-bold text-butter-300">Bạn đang dùng app ADSAT rồi.</p>;
  if (s?.chat) return <p className="mt-7 max-w-xl rounded-xl bg-white p-4 font-semibold text-ink">Bạn đang mở trang này trong một app khác như Zalo hay Facebook, nơi không cài được app. Bấm nút menu (⋯ hoặc ⋮), chọn “Mở bằng trình duyệt”, rồi cài từ {s.device === "android" ? "Chrome" : "Safari"}.</p>;
  return <a href={`#${s?.device ? TO[s.device] : "android"}`} className="btn btn-accent btn-lg mt-7" data-your-device>{s?.device ? `Cài trên ${NAME[s.device]} này` : "Xem cách cài"}</a>;
}
