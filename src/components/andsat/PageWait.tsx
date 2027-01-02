import AdsatLogo from "./AdsatLogo";

const box = "animate-pulse rounded-2xl bg-paper-2 motion-reduce:animate-none";
/** The outline of a page, shown the moment a link is tapped, until the server has its numbers. No text on purpose (Vu). */
export default function PageWait({ header = true }: { header?: boolean }) {
  return (
    <div role="status" aria-label="Đang mở trang" data-wait>
      {header && <div className="sticky top-0 z-40 border-b border-line bg-paper/95"><div className="container-x flex h-16 items-center"><AdsatLogo /></div></div>}
      <div className={header ? "container-x space-y-4 py-6" : "space-y-4 lg:py-6"} aria-hidden="true">
        <div className={`h-9 w-64 max-w-full ${box}`} />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">{[0, 1, 2, 3].map((i) => <div key={i} className={`h-20 ${box}`} />)}</div>
        <div className={`h-[50vh] ${box}`} />
      </div>
    </div>
  );
}
