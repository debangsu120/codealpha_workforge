import { Router } from "express";
import { SearchService } from "../services/search.service.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { catchAsync } from "../utils/helpers.js";

const router = Router();
const searchService = new SearchService();

router.use(authenticate);

router.get("/", catchAsync(async (req, res) => {
  const q = (req.query.q as string) || "";
  const { userId } = req as any;
  const results = await searchService.search(q, userId);
  res.json(results);
}));

export default router;
