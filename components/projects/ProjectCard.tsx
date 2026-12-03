import { CalendarDays, FolderKanban, Trash2 } from "lucide-react";
import { Project, Task } from "@/types";

function formatDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export default function ProjectCard({
  project,
  tasks,
  onDelete,
}: {
  project: Project;
  tasks: Task[];
  onDelete: (id: string) => void;
}) {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.status === "completed").length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="group rounded-xl border border-line bg-panel p-5 transition-colors hover:border-brand/40">
      <div className="mb-4 flex items-start justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand/10 text-brand">
          <FolderKanban size={22} />
        </div>

        <button
          onClick={() => onDelete(project.id)}
          aria-label="Delete project"
          className="rounded-md p-1.5 text-zinc-500 transition-colors hover:bg-rose-500/10 hover:text-rose-400 md:opacity-0 md:group-hover:opacity-100"
        >
          <Trash2 size={16} />
        </button>
      </div>

      <h3 className="font-semibold">{project.name}</h3>
      <p className="mt-1 line-clamp-2 text-sm text-zinc-400">
        {project.description}
      </p>

      <p className="mt-3 text-xs text-zinc-400">
        {total} {total === 1 ? "task" : "tasks"} • {percent}% complete
      </p>

      <div className="mt-2 h-1.5 w-full rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-brand transition-all"
          style={{ width: `${percent}%` }}
        />
      </div>

      {project.deadline && (
        <div className="mt-4 flex items-center gap-1.5 text-xs text-zinc-500">
          <CalendarDays size={14} />
          Due {formatDate(project.deadline)}
        </div>
      )}
    </div>
  );
}