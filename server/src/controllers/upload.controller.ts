import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import { catchAsync } from "../utils/helpers.js";

const router = Router();

router.use(authenticate);

router.get("/signed-url", catchAsync(async (req, res) => {
  const path = req.query.path as string;
  if (!path) {
    res.status(400).json({ error: "Path is required" });
    return;
  }
  // Placeholder: returns a dummy signed URL
  // In production, integrate with Supabase Storage or S3
  res.json({ url: `https://storage.example.com/${path}`, expiresIn: 3600 });
}));

export default router;
