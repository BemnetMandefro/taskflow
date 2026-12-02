import TaskCard from "@/components/tasks/TaskCard";
import { sampleTasks } from "@/lib/sample-data";

export default function TasksPage() {
  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Tasks</h1>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {sampleTasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
}