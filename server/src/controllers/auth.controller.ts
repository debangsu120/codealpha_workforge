import { Router } from "express";
import { AuthService } from "../services/auth.service.js";
import { registerSchema, loginSchema, refreshSchema } from "../validators/auth.validator.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { catchAsync } from "../utils/helpers.js";

const router = Router();
const authService = new AuthService();

router.post("/register", catchAsync(async (req, res) => {
  const data = registerSchema.parse(req.body);
  const result = await authService.register(data);
  res.status(201).json(result);
}));

router.post("/login", catchAsync(async (req, res) => {
  const data = loginSchema.parse(req.body);
  const result = await authService.login(data.email, data.password);
  res.json(result);
}));

router.post("/refresh", catchAsync(async (req, res) => {
  const data = refreshSchema.parse(req.body);
  const result = await authService.refresh(data.refreshToken);
  res.json(result);
}));

router.post("/logout", (_req, res) => {
  res.json({ success: true });
});

router.get("/me", authenticate, catchAsync(async (req, res) => {
  const { userId } = req as any;
  const user = await authService.getMe(userId);
  res.json(user);
}));

export default router;
