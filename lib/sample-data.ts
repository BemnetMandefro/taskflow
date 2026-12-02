import { Project, Task } from "@/types";

export const sampleProjects: Project[] = [
  {
    id: "p1",
    name: "Website Redesign",
    description: "Refresh the company landing page",
    deadline: "2026-12-20",
    createdAt: "2026-11-25",
  },
  {
    id: "p2",
    name: "Mobile App",
    description: "Build the first version of the app",
    deadline: "2027-01-15",
    createdAt: "2026-11-28",
  },
];

export const sampleTasks: Task[] = [
  {
    id: "t1",
    title: "Design homepage mockup",
    description: "Create the layout in Figma",
    status: "completed",
    priority: "high",
    projectId: "p1",
    createdAt: "2026-11-26",
  },
  {
    id: "t2",
    title: "Build navigation bar",
    description: "Responsive navbar with a mobile menu",
    status: "in-progress",
    priority: "medium",
    projectId: "p1",
    createdAt: "2026-11-27",
  },
  {
    id: "t3",
    title: "Write copy for hero section",
    description: "Headline and subtext",
    status: "todo",
    priority: "low",
    projectId: "p1",
    createdAt: "2026-11-28",
  },
  {
    id: "t4",
    title: "Set up app navigation",
    description: "Tab bar with three screens",
    status: "todo",
    priority: "high",
    projectId: "p2",
    createdAt: "2026-11-29",
  },
  {
    id: "t5",
    title: "Plan the onboarding flow",
    description: "Sketch the first three screens",
    status: "in-progress",
    priority: "medium",
    projectId: "p2",
    createdAt: "2026-11-30",
  },
];