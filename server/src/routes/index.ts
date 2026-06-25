import { Router } from "express";
import authRoutes from "../controllers/auth.controller.js";
import workspaceRoutes from "../controllers/workspace.controller.js";
import projectRoutes from "../controllers/project.controller.js";
import boardRoutes from "../controllers/board.controller.js";
import taskRoutes from "../controllers/task.controller.js";
import commentRoutes from "../controllers/comment.controller.js";
import notificationRoutes from "../controllers/notification.controller.js";
import analyticsRoutes from "../controllers/analytics.controller.js";
import searchRoutes from "../controllers/search.controller.js";
import uploadRoutes from "../controllers/upload.controller.js";
import activityRoutes from "../controllers/activity.controller.js";

const router = Router();

router.use("/auth", authRoutes);
router.use("/workspaces", workspaceRoutes);
router.use("/projects", projectRoutes);
router.use("/boards", boardRoutes);
router.use("/tasks", taskRoutes);
router.use("/comments", commentRoutes);
router.use("/notifications", notificationRoutes);
router.use("/analytics", analyticsRoutes);
router.use("/search", searchRoutes);
router.use("/upload", uploadRoutes);
router.use("/activities", activityRoutes);

export default router;
