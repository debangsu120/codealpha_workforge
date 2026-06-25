import type { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/helpers.js";

export function globalErrorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  const statusCode = err instanceof AppError ? err.statusCode : 500;
  res.status(statusCode).json({ error: err.message });
}
