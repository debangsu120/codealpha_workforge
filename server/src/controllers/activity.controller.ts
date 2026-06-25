import { Router } from "express";
import { ActivityRepository } from "../repositories/activity.repository.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { catchAsync } from "../utils/helpers.js";

const router = Router();
const activityRepo = new ActivityRepository();

router.use(authenticate);

router.get("/workspace/:workspaceId", catchAsync(async (req, res) => {
  const limit = req.query.limit ? parseInt(req.query.limit as string, 10) : 50;
  const activities = await activityRepo.findByWorkspaceId(req.params.workspaceId as string, limit);
  res.json(activities);
}));

export default router;
