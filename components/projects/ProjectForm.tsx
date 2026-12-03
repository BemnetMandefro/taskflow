"use client";

import { useState } from "react";
import { Project } from "@/types";

export type NewProject = Omit<Project, "id" | "createdAt">;

const inputStyles =
  "mb-4 w-full rounded-lg border border-line bg-app px-3 py-2 text-sm outline-none focus:border-brand [color-scheme:dark]";

export default function ProjectForm({
  onSubmit,
  onClose,
}: {
  onSubmit: (project: NewProject) => void;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;

    onSubmit({
      name: name.trim(),
      description: description.trim(),
      deadline: deadline || null,
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-xl border border-line bg-panel p-6"
      >
        <h2 className="mb-4 text-lg font-semibold">New Project</h2>

        <label className="mb-1 block text-sm text-zinc-400">Name</label>
        <input
          autoFocus
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Project name"
          className={inputStyles}
        />

        <label className="mb-1 block text-sm text-zinc-400">Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="What is this project about?"
          rows={3}
          className={inputStyles}
        />

        <label className="mb-1 block text-sm text-zinc-400">
          Deadline (optional)
        </label>
        <input
          type="date"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
          className={inputStyles}
        />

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
            Create project
          </button>
        </div>
      </form>
    </div>
  );
}