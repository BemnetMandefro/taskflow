"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Task, TaskStatus } from "@/types";
import { sampleTasks } from "@/lib/sample-data";
import TaskColumn from "./TaskColumn";
import TaskForm, { type NewTask } from "./TaskForm";

const statuses: TaskStatus[] = ["todo", "in-progress", "completed"];

export default function TasksBoard() {
  const [tasks, setTasks] = useState<Task[]>(sampleTasks);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  function addTask(newTask: NewTask) {
    const task: Task = {
      ...newTask,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setTasks((prev) => [task, ...prev]);
  }

  function updateTask(id: string, changes: NewTask) {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...changes } : task))
    );
  }

  function deleteTask(id: string) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }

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
        <h1 className="text-3xl font-bold">Tasks</h1>

        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-200"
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