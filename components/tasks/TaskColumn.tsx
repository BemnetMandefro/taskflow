import { Task, TaskStatus } from "@/types";
import TaskCard from "./TaskCard";

const columnStyles: Record<TaskStatus, { label: string; dot: string }> = {
  todo: { label: "To Do", dot: "bg-zinc-400" },
  "in-progress": { label: "In Progress", dot: "bg-sky-400" },
  completed: { label: "Completed", dot: "bg-emerald-400" },
};

export default function TaskColumn({
  status,
  tasks,
  onDelete,
  onEdit,
}: {
  status: TaskStatus;
  tasks: Task[];
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
}) {
  const { label, dot } = columnStyles[status];

  return (
    <section className="rounded-xl border border-line bg-panel/40 p-4">
      <div className="mb-4 flex items-center gap-2">
        <span className={`h-2.5 w-2.5 rounded-full ${dot}`} />
        <h2 className="text-sm font-semibold">{label}</h2>
        <span className="ml-auto rounded-full bg-white/5 px-2 py-0.5 text-xs text-zinc-400">
          {tasks.length}
        </span>
      </div>

      <div className="flex flex-col gap-3">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}

        {tasks.length === 0 && (
          <p className="py-6 text-center text-sm text-zinc-500">No tasks</p>
        )}
      </div>
    </section>
  );
}