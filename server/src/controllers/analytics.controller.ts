import { Router } from "express";
import { AnalyticsService } from "../services/analytics.service.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { catchAsync } from "../utils/helpers.js";

const router = Router();
const analyticsService = new AnalyticsService();

router.use(authenticate);

router.get("/workspace/:id", catchAsync(async (req, res) => {
  const analytics = await analyticsService.getWorkspaceAnalytics(req.params.id as string);
  res.json(analytics);
}));

router.get("/project/:id", catchAsync(async (req, res) => {
  const analytics = await analyticsService.getProjectAnalytics(req.params.id as string);
  res.json(analytics);
}));

router.get("/workspace/:id/velocity", catchAsync(async (req, res) => {
  const weeks = req.query.weeks ? parseInt(req.query.weeks as string, 10) : undefined;
  const data = await analyticsService.getVelocity(req.params.id as string, weeks);
  res.json(data);
}));

router.get("/workspace/:id/distribution", catchAsync(async (req, res) => {
  const data = await analyticsService.getDistribution(req.params.id as string);
  res.json(data);
}));

router.get("/workspace/:id/productivity", catchAsync(async (req, res) => {
  const days = req.query.days ? parseInt(req.query.days as string, 10) : undefined;
  const data = await analyticsService.getProductivity(req.params.id as string, days);
  res.json(data);
}));

router.get("/workspace/:id/progress", catchAsync(async (req, res) => {
  const data = await analyticsService.getProgress(req.params.id as string);
  res.json(data);
}));

router.get("/workspace/:id/heatmap", catchAsync(async (req, res) => {
  const days = req.query.days ? parseInt(req.query.days as string, 10) : undefined;
  const data = await analyticsService.getHeatmap(req.params.id as string, days);
  res.json(data);
}));

export default router;
