import type { LucideIcon } from "lucide-react";

export default function StatCard({
  label,
  value,
  icon: Icon,
  iconStyle,
}: {
  label: string;
  value: string | number;
  icon: LucideIcon;
  iconStyle: string;
}) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-line bg-panel p-5">
      <div
        className={`flex h-12 w-12 items-center justify-center rounded-xl ${iconStyle}`}
      >
        <Icon size={24} />
      </div>

      <div>
        <p className="text-sm text-zinc-400">{label}</p>
        <p className="text-3xl font-bold">{value}</p>
      </div>
    </div>
  );
}