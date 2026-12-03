"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { Project, Task } from "@/types";
import { sampleProjects, sampleTasks } from "@/lib/sample-data";

type NewTask = Omit<Task, "id" | "createdAt">;
type NewProject = Omit<Project, "id" | "createdAt">;

interface DataContextValue {
  tasks: Task[];
  projects: Project[];
  addTask: (task: NewTask) => void;
  updateTask: (id: string, changes: NewTask) => void;
  deleteTask: (id: string) => void;
  addProject: (project: NewProject) => void;
  deleteProject: (id: string) => void;
}

const DataContext = createContext<DataContextValue | null>(null);

function today() {
  return new Date().toISOString().slice(0, 10);
}

export function DataProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(sampleTasks);
  const [projects, setProjects] = useState<Project[]>(sampleProjects);

  function addTask(newTask: NewTask) {
    const task: Task = {
      ...newTask,
      id: crypto.randomUUID(),
      createdAt: today(),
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

  function addProject(newProject: NewProject) {
    const project: Project = {
      ...newProject,
      id: crypto.randomUUID(),
      createdAt: today(),
    };
    setProjects((prev) => [project, ...prev]);
  }

  function deleteProject(id: string) {
    setProjects((prev) => prev.filter((project) => project.id !== id));
    setTasks((prev) =>
      prev.map((task) =>
        task.projectId === id ? { ...task, projectId: null } : task
      )
    );
  }

  return (
    <DataContext.Provider
      value={{
        tasks,
        projects,
        addTask,
        updateTask,
        deleteTask,
        addProject,
        deleteProject,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error("useData must be used inside a DataProvider");
  }
  return context;
}