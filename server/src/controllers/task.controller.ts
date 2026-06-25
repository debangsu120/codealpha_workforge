import { Router } from "express";
import { TaskService } from "../services/task.service.js";
import { createTaskSchema, updateTaskSchema, reorderSchema } from "../validators/task.validator.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { catchAsync } from "../utils/helpers.js";
import { ZodError } from "zod";
import prisma from "../prisma/client.js";

const router = Router();
const taskService = new TaskService();

router.use(authenticate);

router.get("/", catchAsync(async (req, res) => {
  const projectId = req.query.projectId as string | undefined;
  const workspaceId = req.query.workspaceId as string | undefined;
  const status = req.query.status as string | undefined;
  const priority = req.query.priority as string | undefined;
  const assigneeId = req.query.assigneeId as string | undefined;
  const tasks = await taskService.getTasks(projectId || "", workspaceId, { status, priority, assigneeId });
  res.json(tasks);
}));

router.get("/:id", catchAsync(async (req, res) => {
  const task = await taskService.getTask(req.params.id as string);
  res.json(task);
}));

router.post("/", catchAsync(async (req, res) => {
  try {
    const parsed = createTaskSchema.parse(req.body);
    const { userId } = req as any;
    const { ProjectRepository } = await import("../repositories/project.repository.js");
    const projectRepo = new ProjectRepository();
    const project = await projectRepo.findById(parsed.projectId);
    let boardId = parsed.boardId;
    if (!boardId && parsed.columnId) {
      const column = await prisma.column.findUnique({ where: { id: parsed.columnId }, select: { boardId: true } });
      boardId = column?.boardId;
    }
    if (!boardId) {
      res.status(400).json({ error: "Unable to determine board ID" });
      return;
    }
    const task = await taskService.createTask({
      ...parsed,
      boardId,
      workspaceId: project?.workspaceId || "",
      dueDate: parsed.dueDate ? new Date(parsed.dueDate) : undefined,
    }, userId);
    res.status(201).json(task);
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
    const parsed = updateTaskSchema.parse(req.body);
    const { userId } = req as any;
    const { dueDate, assigneeId, ...rest } = parsed;
    const task = await taskService.updateTask(req.params.id as string, {
      ...rest,
      dueDate: dueDate ? new Date(dueDate) : undefined,
      assigneeId: assigneeId ?? undefined,
    }, userId);
    res.json(task);
  } catch (err) {
    if (err instanceof ZodError) {
      res.status(400).json({ error: err.errors[0].message });
      return;
    }
    throw err;
  }
}));

router.delete("/:id", catchAsync(async (req, res) => {
  await taskService.deleteTask(req.params.id as string);
  res.json({ success: true });
}));

router.patch("/:id/move", catchAsync(async (req, res) => {
  const { columnId } = req.body;
  const task = await taskService.moveTask(req.params.id as string, columnId);
  res.json(task);
}));

router.patch("/:id/assign", catchAsync(async (req, res) => {
  const { assigneeId } = req.body;
  const { userId } = req as any;
  const task = await taskService.assignTask(req.params.id as string, assigneeId, userId);
  res.json(task);
}));

router.post("/reorder", catchAsync(async (req, res) => {
  try {
    const data = reorderSchema.parse(req.body);
    const result = await taskService.reorderTasks(data.taskIds, data.columnId);
    res.json(result);
  } catch (err) {
    if (err instanceof ZodError) {
      res.status(400).json({ error: err.errors[0].message });
      return;
    }
    throw err;
  }
}));

export default router;
