"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Task, TaskStatus } from "@/types";
import { useData } from "@/hooks/useData";
import TaskColumn from "./TaskColumn";
import TaskForm, { type NewTask } from "./TaskForm";

const statuses: TaskStatus[] = ["todo", "in-progress", "completed"];

export default function TasksBoard() {
  const { tasks, addTask, updateTask, deleteTask } = useData();
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  function closeForm() {
    setShowForm(false);
    setEditingTask(null);
  }

  function handleSubmit(data: NewTask) {
    if (editingTask) {
      updateTask(editingTask.id, data);
    } else {
      addTask(data);
    }
    closeForm();
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Tasks</h1>
          <p className="mt-1 text-sm text-zinc-400">
            Track and manage your tasks across all projects.
          </p>
        </div>

        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-medium text-on-brand hover:bg-brand/90"
        >
          <Plus size={16} />
          New task
        </button>
      </div>

      <div className="grid items-start gap-4 lg:grid-cols-3">
        {statuses.map((status) => (
          <TaskColumn
            key={status}
            status={status}
            tasks={tasks.filter((task) => task.status === status)}
            onDelete={deleteTask}
            onEdit={setEditingTask}
          />
        ))}
      </div>

      {(showForm || editingTask) && (
        <TaskForm
          key={editingTask?.id ?? "new"}
          task={editingTask ?? undefined}
          onSubmit={handleSubmit}
          onClose={closeForm}
        />
      )}
    </div>
  );
}