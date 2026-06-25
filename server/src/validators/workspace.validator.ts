import { z } from "zod";

export const createWorkspaceSchema = z.object({
  name: z.string().min(1, "Name is required"),
  logoUrl: z.string().optional(),
});

export const updateWorkspaceSchema = z.object({
  name: z.string().min(1, "Name is required").optional(),
  description: z.string().optional(),
  logoUrl: z.string().optional(),
});

export const inviteMemberSchema = z.object({
  email: z.string().email("Invalid email"),
  role: z.string().optional(),
});
