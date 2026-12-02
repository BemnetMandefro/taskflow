import { Task, TaskPriority } from "@/types";

const priorityStyles: Record<TaskPriority, string> = {
  low: "bg-emerald-500/10 text-emerald-400",
  medium: "bg-amber-500/10 text-amber-400",
  high: "bg-rose-500/10 text-rose-400",
};

export default function TaskCard({ task }: { task: Task }) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4 transition-colors hover:border-zinc-700">
      <div className="mb-2 flex items-start justify-between gap-3">
        <h3 className="font-medium">{task.title}</h3>
        <span
          className={`rounded-full px-2 py-0.5 text-xs capitalize ${priorityStyles[task.priority]}`}
        >
          {task.priority}
        </span>
      </div>

      <p className="text-sm text-zinc-400">{task.description}</p>
    </div>
  );
}