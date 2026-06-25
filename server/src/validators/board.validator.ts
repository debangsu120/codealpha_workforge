import { z } from "zod";

export const createBoardSchema = z.object({
  projectId: z.string().uuid("Invalid project ID"),
  name: z.string().min(1, "Name is required"),
});

export const updateBoardSchema = z.object({
  name: z.string().min(1, "Name is required").optional(),
});

export const createColumnSchema = z.object({
  boardId: z.string().uuid("Invalid board ID"),
  title: z.string().min(1, "Title is required"),
  position: z.number().optional(),
});

export const updateColumnSchema = z.object({
  title: z.string().min(1, "Title is required").optional(),
  position: z.number().optional(),
});
