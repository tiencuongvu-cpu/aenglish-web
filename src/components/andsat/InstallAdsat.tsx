"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { askInstall, canInstall, inApp, inChatApp, onInstallChange, thisDevice, type Device } from "@/components/app/install";

const PAGE = "https://aenglish.online/andsat/cai-app";
const TO: Record<Device, string> = { android: "android", iphone: "iphone", ipad: "iphone", mac: "mac", windows: "windows" };
const NAME: Record<Device, string> = { android: "điện thoại Android", iphone: "iPhone", ipad: "iPad", mac: "máy Mac", windows: "máy tính" };

/** Newer Chrome and Edge on computers can install the app of the open page when asked. This also works when the Aenglish app is already on
    the computer: Aenglish covers the whole address, so the browser then never offers ADSAT by itself. */
type Installer = Navigator & { install?: () => Promise<unknown> };
const direct = () => typeof (navigator as Installer).install === "function";

type Browser = "edge" | "chrome" | "other";
function thisBrowser(): Browser {
  const ua = navigator.userAgent;
  if (/Edg\//.test(ua)) return "edge";
  return /Chrome\//.test(ua) && !/OPR\/|coc_coc|Vivaldi|YaBrowser/i.test(ua) ? "chrome" : "other";
}

function CopyLink() {
  const [done, setDone] = useState(false);
  return <button type="button" className="btn-soft min-h-11" onClick={() => void navigator.clipboard?.writeText(PAGE).then(() => setDone(true), () => {})}>{done ? "Đã chép đường dẫn" : "Chép đường dẫn trang này"}</button>;
}

/** What to do by hand, in the words of the browser that is open. */
function ByHand({ device }: { device: Device }) {
  const b = thisBrowser();
  return (
    <div role="status" className="mt-4 max-w-xl rounded-xl border border-line bg-white p-4 text-ink" data-by-hand>
      <p className="font-extrabold">App chưa được cài. Bấm nút để thử lại, hoặc làm như sau:</p>
      {b === "edge" && <p className="mt-2">Bấm <b>⋯</b> ở góc trên bên phải, chọn <b>Công cụ khác</b>, <b>Ứng dụng</b>, rồi <b>Cài đặt trang web này dưới dạng ứng dụng</b>.</p>}
      {b === "chrome" && <p className="mt-2">Bấm <b>⋮</b> ở góc trên bên phải, chọn <b>Truyền, lưu và chia sẻ</b>, rồi <b>Cài đặt trang dưới dạng ứng dụng</b>. Nếu chỉ thấy <b>Tạo lối tắt</b>, chọn mục đó và đánh dấu <b>Mở dưới dạng cửa sổ</b>.</p>}
      {b === "other" && (device === "mac"
        ? <p className="mt-2">Trong Safari, trên thanh menu chọn <b>Tệp</b>, rồi <b>Thêm vào Dock</b>. Trình duyệt khác thì mở trang này bằng Safari hoặc Chrome.</p>
        : <p className="mt-2">Mở trang này bằng <b>Edge</b> hoặc <b>Chrome</b> rồi bấm nút cài.</p>)}
      <div className="mt-3 flex flex-wrap gap-2">
        {b === "other" && /Windows/.test(navigator.userAgent) && <a href={`microsoft-edge:${PAGE}`} className="btn btn-blue">Mở bằng Edge</a>}
        <CopyLink />
      </div>
    </div>
  );
}

/** One press installs: the browser's own window if it is ready, else `navigator.install`, else the steps by hand. */
function useInstall() {
  const [state, setState] = useState<"" | "busy" | "done" | "hand">("");
  useEffect(() => {
    const ok = () => setState("done");
    window.addEventListener("appinstalled", ok);
    return () => window.removeEventListener("appinstalled", ok);
  }, []);
  const press = async () => {
    setState("busy");
    const settle = (s: "" | "done" | "hand") => setState((now) => (now === "done" ? now : s));
    try {
      if (canInstall()) {
        await askInstall();
        settle("");
      } else if (direct()) {
        await (navigator as Installer).install!();
        settle("done");
      } else settle("hand");
    } catch (e) {
      settle("hand"); // refused, or the visitor pressed Cancel: leave another way open
    }
  };
  return { state, press };
}

function Press({ device, label, className }: { device: Device; label: string; className: string }) {
  const { state, press } = useInstall();
  return (
    <>
      <button type="button" className={className} disabled={state === "busy"} onClick={() => void press()} data-install-now>{label}</button>
      {state === "done" && <p role="status" className="mt-4 max-w-xl rounded-xl border border-line bg-white p-4 font-semibold text-ink" data-installed>Đã cài xong. {device === "windows" ? "Lần sau mở ADSAT từ menu Start. Muốn mở nhanh hơn, bấm chuột phải vào biểu tượng ở thanh tác vụ rồi chọn Ghim." : "Lần sau mở ADSAT từ biểu tượng của app."}</p>}
      {state === "hand" && <ByHand device={device} />}
    </>
  );
}

type Here = { device: Device | null; app: boolean; chat: boolean; direct: boolean };
function useHere() {
  const [s, setS] = useState<Here | null>(null);
  useEffect(() => setS({ device: thisDevice(), app: inApp(), chat: inChatApp(), direct: direct() }), []);
  return s;
}

/** The button under the title: installs at once on a computer, shows the steps on a phone. */
export function InstallHere() {
  const s = useHere();
  const ready = useSyncExternalStore(onInstallChange, canInstall, () => false);
  const big = "btn btn-accent btn-lg mt-7";
  if (s?.chat) return (
    <div className="mt-7 max-w-xl rounded-xl bg-white p-4 text-ink">
      <p className="font-semibold">Bạn đang mở trang này trong một app khác như Zalo hay Facebook, nơi không cài được app. Bấm nút menu (⋯ hoặc ⋮), chọn “Mở bằng trình duyệt”, rồi cài từ {s.device === "android" ? "Chrome" : "Safari"}.</p>
      <div className="mt-3"><CopyLink /></div>
    </div>
  );
  const press = s?.device === "windows" || (s?.device === "mac" && (ready || s.direct));
  // the Aenglish app shows ADSAT's pages too, so a window of its own does not prove that this is the ADSAT app
  if (s?.app) return (
    <>
      <p className="mt-7 max-w-xl font-bold text-butter-300">Nếu bạn mở trang này từ biểu tượng ADSAT thì app đã cài xong. Nếu đang ở trong app Aenglish, {press ? "bấm nút dưới đây để cài thêm app ADSAT." : "hãy mở trang này bằng trình duyệt để cài thêm app ADSAT."}</p>
      {press && <Press device={s.device!} label="Cài app ADSAT" className="btn btn-accent btn-lg mt-4" />}
    </>
  );
  if (press) return <Press device={s!.device!} label={`Cài trên ${NAME[s!.device!]} này`} className={big} />;
  return <a href={`#${s?.device ? TO[s.device] : "android"}`} className={big} data-your-device>{s?.device ? `Cài trên ${NAME[s.device]} này` : "Xem cách cài"}</a>;
}

/** The button in the card of one device: only on that device, and always there on a Windows computer. */
export function InstallCard({ on }: { on: "android" | "mac" | "windows" }) {
  const s = useHere();
  const ready = useSyncExternalStore(onInstallChange, canInstall, () => false);
  if (s?.device !== on || s.chat || (on !== "windows" && !ready && !s.direct)) return null;
  return <Press device={on} label="Cài ngay" className="btn btn-blue mt-4" />;
}
