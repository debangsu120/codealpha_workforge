import { Router } from "express";
import { BoardService } from "../services/board.service.js";
import { createBoardSchema, updateBoardSchema, createColumnSchema, updateColumnSchema } from "../validators/board.validator.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { catchAsync } from "../utils/helpers.js";
import { ZodError } from "zod";

const router = Router();
const boardService = new BoardService();

router.use(authenticate);

router.get("/by-project/:projectId", catchAsync(async (req, res) => {
  const boards = await boardService.getBoards(req.params.projectId as string);
  res.json(boards);
}));

router.get("/:id", catchAsync(async (req, res) => {
  const board = await boardService.getBoard(req.params.id as string);
  res.json(board);
}));

router.post("/", catchAsync(async (req, res) => {
  try {
    const data = createBoardSchema.parse(req.body);
    const board = await boardService.createBoard(data);
    res.status(201).json(board);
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
    const data = updateBoardSchema.parse(req.body);
    const board = await boardService.updateBoard(req.params.id as string, data);
    res.json(board);
  } catch (err) {
    if (err instanceof ZodError) {
      res.status(400).json({ error: err.errors[0].message });
      return;
    }
    throw err;
  }
}));

router.delete("/:id", catchAsync(async (req, res) => {
  await boardService.deleteBoard(req.params.id as string);
  res.json({ success: true });
}));

router.post("/:id/columns", catchAsync(async (req, res) => {
  try {
    const parsed = createColumnSchema.parse({ ...req.body, boardId: req.params.id as string });
    const column = await boardService.createColumn({ ...parsed, position: parsed.position ?? 0 });
    res.status(201).json(column);
  } catch (err) {
    if (err instanceof ZodError) {
      res.status(400).json({ error: err.errors[0].message });
      return;
    }
    throw err;
  }
}));

router.patch("/columns/:id", catchAsync(async (req, res) => {
  try {
    const data = updateColumnSchema.parse(req.body);
    const column = await boardService.updateColumn(req.params.id as string, data);
    res.json(column);
  } catch (err) {
    if (err instanceof ZodError) {
      res.status(400).json({ error: err.errors[0].message });
      return;
    }
    throw err;
  }
}));

router.delete("/columns/:id", catchAsync(async (req, res) => {
  await boardService.deleteColumn(req.params.id as string);
  res.json({ success: true });
}));

export default router;
