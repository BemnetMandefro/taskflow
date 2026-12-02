export type TaskStatus = "todo" | "in-progress" | "completed";

export type TaskPriority = "low" | "medium" | "high";

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  projectId: string | null;
  createdAt: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  deadline: string | null;
  createdAt: string;
}