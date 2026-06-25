import { Router } from "express";
import { WorkspaceService } from "../services/workspace.service.js";
import { createWorkspaceSchema, updateWorkspaceSchema, inviteMemberSchema } from "../validators/workspace.validator.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { catchAsync } from "../utils/helpers.js";
import { ZodError } from "zod";

const router = Router();
const workspaceService = new WorkspaceService();

router.use(authenticate);

router.get("/", catchAsync(async (req, res) => {
  const { userId } = req as any;
  const workspaces = await workspaceService.getWorkspaces(userId);
  res.json(workspaces);
}));

router.get("/:id", catchAsync(async (req, res) => {
  const workspace = await workspaceService.getWorkspace(req.params.id as string);
  res.json(workspace);
}));

router.post("/", catchAsync(async (req, res) => {
  try {
    const data = createWorkspaceSchema.parse(req.body);
    const { userId } = req as any;
    const workspace = await workspaceService.createWorkspace(data, userId);
    res.status(201).json(workspace);
  } catch (err) {
    if (err instanceof ZodError) {
      res.status(400).json({ error: err.errors[0].message });
      return;
    }
    throw err;
  }
}));

router.patch("/:id", catchAsync(async (req, res) => {
  try {
    const data = updateWorkspaceSchema.parse(req.body);
    const workspace = await workspaceService.updateWorkspace(req.params.id as string, data);
    res.json(workspace);
  } catch (err) {
    if (err instanceof ZodError) {
      res.status(400).json({ error: err.errors[0].message });
      return;
    }
    throw err;
  }
}));

router.delete("/:id", catchAsync(async (req, res) => {
  await workspaceService.deleteWorkspace(req.params.id as string);
  res.json({ success: true });
}));

router.get("/:id/members", catchAsync(async (req, res) => {
  const members = await workspaceService.getMembers(req.params.id as string);
  res.json(members);
}));

router.post("/:id/invite", catchAsync(async (req, res) => {
  try {
    const data = inviteMemberSchema.parse(req.body);
    const result = await workspaceService.inviteMember(req.params.id as string, data.email, data.role);
    res.json(result);
  } catch (err) {
    if (err instanceof ZodError) {
      res.status(400).json({ error: err.errors[0].message });
      return;
    }
    throw err;
  }
}));

router.patch("/members/:memberId", catchAsync(async (req, res) => {
  const { role } = req.body;
  const result = await workspaceService.updateMemberRole(req.params.memberId as string, role);
  res.json(result);
}));

router.delete("/members/:memberId", catchAsync(async (req, res) => {
  await workspaceService.removeMember(req.params.memberId as string);
  res.json({ success: true });
}));

router.post("/:id/presence", catchAsync(async (req, res) => {
  const { userId } = req as any;
  res.json({ userId, workspaceId: req.params.id, status: "online" });
}));

export default router;
