import { Router } from "express";
import { CommentService } from "../services/comment.service.js";
import { createCommentSchema, updateCommentSchema } from "../validators/comment.validator.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { catchAsync } from "../utils/helpers.js";
import { ZodError } from "zod";

const router = Router();
const commentService = new CommentService();

router.use(authenticate);

router.get("/task/:taskId", catchAsync(async (req, res) => {
  const comments = await commentService.getComments(req.params.taskId as string);
  res.json(comments);
}));

router.post("/", catchAsync(async (req, res) => {
  try {
    const data = createCommentSchema.parse({ ...req.body, content: req.body.content || req.body.body });
    const { userId } = req as any;
    const comment = await commentService.createComment({ taskId: data.taskId, content: data.content }, userId);
    res.status(201).json(comment);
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
    const data = updateCommentSchema.parse(req.body);
    const { userId } = req as any;
    const comment = await commentService.updateComment(req.params.id as string, data.content, userId);
    res.json(comment);
  } catch (err) {
    if (err instanceof ZodError) {
      res.status(400).json({ error: err.errors[0].message });
      return;
    }
    throw err;
  }
}));

router.delete("/:id", catchAsync(async (req, res) => {
  const { userId } = req as any;
  await commentService.deleteComment(req.params.id as string, userId);
  res.json({ success: true });
}));

export default router;
