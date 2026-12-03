"use client";

import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Circle,
  CircleCheck,
  Clock,
  FolderKanban,
  TrendingUp,
} from "lucide-react";
import { useData } from "@/hooks/useData";
import { TaskPriority } from "@/types";
import ProjectCard from "@/components/projects/ProjectCard";
import StatCard from "./StatCard";

const priorityStyles: Record<TaskPriority, string> = {
  low: "bg-slate-500/10 text-slate-400",
  medium: "bg-amber-500/10 text-amber-400",
  high: "bg-rose-500/10 text-rose-400",
};

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

function formatDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export default function DashboardView() {
  const { projects, tasks, deleteProject } = useData();

  const completed = tasks.filter((task) => task.status === "completed").length;
  const inProgress = tasks.filter(
    (task) => task.status === "in-progress"
  ).length;
  const productivity =
    tasks.length === 0 ? 0 : Math.round((completed / tasks.length) * 100);

  const topProjects = projects.slice(0, 3);
  const recentTasks = tasks.slice(0, 5);

  return (
    <div className="space-y-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold" suppressHydrationWarning>
            {getGreeting()}, Bemnet! 👋
          </h1>
          <p className="mt-1 text-zinc-400">Let&apos;s get things done today.</p>
        </div>

        <div
          className="hidden items-center gap-2 rounded-xl border border-line bg-panel px-4 py-2.5 text-sm sm:flex"
          suppressHydrationWarning
        >
          <CalendarDays size={16} />
          {new Date().toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Projects"
          value={projects.length}
          icon={FolderKanban}
          iconStyle="bg-brand/10 text-brand"
        />
        <StatCard
          label="Tasks Completed"
          value={completed}
          icon={CircleCheck}
          iconStyle="bg-emerald-500/10 text-emerald-400"
        />
        <StatCard
          label="In Progress"
          value={inProgress}
          icon={Clock}
          iconStyle="bg-sky-500/10 text-sky-400"
        />
        <StatCard
          label="Productivity"
          value={`${productivity}%`}
          icon={TrendingUp}
          iconStyle="bg-brand/10 text-brand"
        />
      </div>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Your Projects</h2>
          <Link
            href="/projects"
            className="flex items-center gap-1 text-sm text-brand hover:underline"
          >
            View all <ArrowRight size={16} />
          </Link>
        </div>

        {topProjects.length === 0 ? (
          <p className="rounded-xl border border-dashed border-line py-10 text-center text-sm text-zinc-500">
            No projects yet
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {topProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                tasks={tasks.filter((task) => task.projectId === project.id)}
                onDelete={deleteProject}
              />
            ))}
          </div>
        )}
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">My Tasks</h2>
          <Link
            href="/tasks"
            className="flex items-center gap-1 text-sm text-brand hover:underline"
          >
            View all <ArrowRight size={16} />
          </Link>
        </div>

        <div className="rounded-xl border border-line bg-panel">
          {recentTasks.length === 0 ? (
            <p className="py-10 text-center text-sm text-zinc-500">
              No tasks yet
            </p>
          ) : (
            <ul>
              {recentTasks.map((task) => {
                const done = task.status === "completed";

                return (
                  <li
                    key={task.id}
                    className="flex items-center gap-3 border-b border-line px-5 py-3 last:border-b-0"
                  >
                    {done ? (
                      <CircleCheck size={20} className="text-emerald-400" />
                    ) : (
                      <Circle size={20} className="text-zinc-600" />
                    )}

                    <span
                      className={`flex-1 text-sm ${
                        done ? "text-zinc-500 line-through" : ""
                      }`}
                    >
                      {task.title}
                    </span>

                    <span
                      className={`rounded-full px-2 py-0.5 text-xs capitalize ${priorityStyles[task.priority]}`}
                    >
                      {task.priority}
                    </span>

                    <span className="hidden w-20 items-center gap-1.5 text-xs text-zinc-500 sm:flex">
                      <CalendarDays size={14} />
                      {formatDate(task.createdAt)}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}