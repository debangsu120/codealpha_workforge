import { Request } from "express";

export interface AuthenticatedRequest extends Request {
  userId: string;
  userEmail: string;
}

export interface PaginationQuery {
  page?: string;
  limit?: string;
}

export interface TokenPayload {
  userId: string;
  email: string;
}
