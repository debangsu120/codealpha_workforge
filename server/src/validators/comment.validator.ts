import { z } from "zod";

export const createCommentSchema = z.object({
  taskId: z.string().uuid("Invalid task ID"),
  content: z.string().min(1, "Content is required"),
  body: z.string().optional(),
});

export const updateCommentSchema = z.object({
  content: z.string().min(1, "Content is required"),
});
