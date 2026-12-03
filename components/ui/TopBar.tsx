import { Bell, Search } from "lucide-react";

export default function TopBar() {
  return (
    <header className="flex items-center justify-between gap-4 border-b border-line px-8 py-4">
      <div className="flex w-full max-w-xl items-center gap-3 rounded-xl border border-line bg-panel px-4 py-2.5">
        <Search size={18} className="text-zinc-500" />
        <input
          placeholder="Search anything..."
          className="w-full bg-transparent text-sm outline-none placeholder:text-zinc-500"
        />
      </div>

      <div className="flex items-center gap-4">
        <button
          aria-label="Notifications"
          className="relative rounded-lg p-2 text-zinc-400 hover:bg-white/5 hover:text-white"
        >
          <Bell size={20} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500" />
        </button>

        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-sm font-semibold text-on-brand">
            BM
          </div>
          <span className="hidden text-sm font-medium sm:block">
            Bemnet M.
          </span>
        </div>
      </div>
    </header>
  );
}