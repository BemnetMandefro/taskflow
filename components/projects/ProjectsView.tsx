"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { useData } from "@/hooks/useData";
import ProjectCard from "./ProjectCard";
import ProjectForm from "./ProjectForm";

export default function ProjectsView() {
  const { projects, tasks, addProject, deleteProject } = useData();
  const [showForm, setShowForm] = useState(false);

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Projects</h1>
          <p className="mt-1 text-sm text-zinc-400">
            Organize and manage all your projects.
          </p>
        </div>

        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-medium text-on-brand hover:bg-brand/90"
        >
          <Plus size={16} />
          New project
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            tasks={tasks.filter((task) => task.projectId === project.id)}
            onDelete={deleteProject}
          />
        ))}

        <button
          onClick={() => setShowForm(true)}
          className="flex min-h-48 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-line text-zinc-500 transition-colors hover:border-brand/50 hover:text-brand"
        >
          <Plus size={24} />
          <span className="text-sm">Create New Project</span>
        </button>
      </div>

      {showForm && (
        <ProjectForm
          onSubmit={(data) => {
            addProject(data);
            setShowForm(false);
          }}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
}