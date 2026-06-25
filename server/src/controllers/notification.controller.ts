import { Router } from "express";
import { NotificationService } from "../services/notification.service.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { catchAsync } from "../utils/helpers.js";

const router = Router();
const notificationService = new NotificationService();

router.use(authenticate);

router.get("/", catchAsync(async (req, res) => {
  const { userId } = req as any;
  const filter = req.query.filter as string | undefined;
  const notifications = await notificationService.getNotifications(userId, filter);
  res.json(notifications);
}));

router.get("/unread-count", catchAsync(async (req, res) => {
  const { userId } = req as any;
  const count = await notificationService.getUnreadCount(userId);
  res.json({ count });
}));

router.patch("/:id/read", catchAsync(async (req, res) => {
  const { userId } = req as any;
  await notificationService.markAsRead(req.params.id as string);
  res.json({ success: true });
}));

router.patch("/read-all", catchAsync(async (req, res) => {
  const { userId } = req as any;
  await notificationService.markAllAsRead(userId);
  res.json({ success: true });
}));

export default router;
