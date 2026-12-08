import { DEMO } from "@/lib/demo/mode";

export default function DemoBanner() {
  if (!DEMO) return null;
  return (
    <div className="bg-butter-300 px-4 py-1.5 text-center text-xs font-bold text-ink">
      Demo mode: sample data only. Changes are kept only until the demo restarts.
    </div>
  );
}
