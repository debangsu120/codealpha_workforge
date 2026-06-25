import { z } from "zod";

export const createTaskSchema = z.object({
  boardId: z.string().uuid("Invalid board ID").optional(),
  columnId: z.string().uuid("Invalid column ID"),
  projectId: z.string().uuid("Invalid project ID"),
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  priority: z.string().optional(),
  status: z.string().optional(),
  dueDate: z.string().optional(),
  assigneeId: z.string().uuid("Invalid assignee ID").optional(),
});

export const updateTaskSchema = z.object({
  title: z.string().min(1, "Title is required").optional(),
  description: z.string().optional(),
  priority: z.string().optional(),
  status: z.string().optional(),
  dueDate: z.string().nullable().optional(),
  assigneeId: z.string().uuid("Invalid assignee ID").nullable().optional(),
  columnId: z.string().uuid("Invalid column ID").optional(),
});

export const reorderSchema = z.object({
  columnId: z.string().uuid("Invalid column ID"),
  taskIds: z.array(z.string().uuid("Invalid task ID")),
});
