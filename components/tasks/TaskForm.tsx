"use client";

import { useState } from "react";
import { Task, TaskPriority, TaskStatus } from "@/types";
import { useData } from "@/hooks/useData";

export type NewTask = Omit<Task, "id" | "createdAt">;

const inputStyles =
  "mb-4 w-full rounded-lg border border-line bg-app px-3 py-2 text-sm outline-none focus:border-brand [color-scheme:dark]";

export default function TaskForm({
  task,
  onSubmit,
  onClose,
}: {
  task?: Task;
  onSubmit: (task: NewTask) => void;
  onClose: () => void;
}) {
  const { projects } = useData();
  const isEditing = Boolean(task);

  const [title, setTitle] = useState(task?.title ?? "");
  const [description, setDescription] = useState(task?.description ?? "");
  const [status, setStatus] = useState<TaskStatus>(task?.status ?? "todo");
  const [priority, setPriority] = useState<TaskPriority>(
    task?.priority ?? "medium"
  );
  const [projectId, setProjectId] = useState(task?.projectId ?? "");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      status,
      priority,
      projectId: projectId || null,
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-xl border border-line bg-panel p-6"
      >
        <h2 className="mb-4 text-lg font-semibold">
          {isEditing ? "Edit Task" : "New Task"}
        </h2>

        <label className="mb-1 block text-sm text-zinc-400">Title</label>
        <input
          autoFocus
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs to be done?"
          className={inputStyles}
        />

        <label className="mb-1 block text-sm text-zinc-400">Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Add some details"
          rows={3}
          className={inputStyles}
        />

        <label className="mb-1 block text-sm text-zinc-400">Project</label>
        <select
          value={projectId}
          onChange={(e) => setProjectId(e.target.value)}
          className={inputStyles}
        >
          <option value="">No project</option>
          {projects.map((project) => (
            <option key={project.id} value={project.id}>
              {project.name}
            </option>
          ))}
        </select>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-1 block text-sm text-zinc-400">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as TaskStatus)}
              className={inputStyles}
            >
              <option value="todo">To Do</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm text-zinc-400">Priority</label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as TaskPriority)}
              className={inputStyles}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>

        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-4 py-2 text-sm text-zinc-400 hover:text-white"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-lg bg-brand px-4 py-2 text-sm font-medium text-on-brand hover:bg-brand/90"
          >
            {isEditing ? "Save changes" : "Create task"}
          </button>
        </div>
      </form>
    </div>
  );
}