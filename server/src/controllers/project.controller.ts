import { Router } from "express";
import { ProjectService } from "../services/project.service.js";
import { createProjectSchema, updateProjectSchema } from "../validators/project.validator.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { catchAsync } from "../utils/helpers.js";
import { ZodError } from "zod";

const router = Router();
const projectService = new ProjectService();

router.use(authenticate);

router.get("/", catchAsync(async (req, res) => {
  const workspaceId = req.query.workspaceId as string;
  if (!workspaceId) {
    res.json([]);
    return;
  }
  const projects = await projectService.getProjects(workspaceId);
  res.json(projects);
}));

router.get("/:id", catchAsync(async (req, res) => {
  const project = await projectService.getProject(req.params.id as string);
  res.json(project);
}));

router.post("/", catchAsync(async (req, res) => {
  try {
    const parsed = createProjectSchema.parse(req.body);
    const { userId } = req as any;
    const project = await projectService.createProject({
      ...parsed,
      startDate: parsed.startDate ? new Date(parsed.startDate) : undefined,
      endDate: parsed.endDate ? new Date(parsed.endDate) : undefined,
    }, userId);
    res.status(201).json(project);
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
    const parsed = updateProjectSchema.parse(req.body);
    const project = await projectService.updateProject(req.params.id as string, {
      ...parsed,
      startDate: parsed.startDate ? new Date(parsed.startDate) : undefined,
      endDate: parsed.endDate ? new Date(parsed.endDate) : undefined,
    });
    res.json(project);
  } catch (err) {
    if (err instanceof ZodError) {
      res.status(400).json({ error: err.errors[0].message });
      return;
    }
    throw err;
  }
}));

router.delete("/:id", catchAsync(async (req, res) => {
  await projectService.deleteProject(req.params.id as string);
  res.json({ success: true });
}));

export default router;
