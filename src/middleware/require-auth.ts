import type { NextFunction, Request, Response } from "express";

import { verifyAccessToken } from "../modules/auth/auth.token.js";

export interface AuthenticatedRequest extends Request {
  userId?: string;
}

export const requireAuth = (
  request: AuthenticatedRequest,
  response: Response,
  next: NextFunction,
): void => {
  const authorizationHeader = request.headers.authorization;

  if (!authorizationHeader?.startsWith("Bearer ")) {
    response.status(401).json({
      message: "Missing or invalid Authorization header",
    });
    return;
  }

  const token = authorizationHeader.slice("Bearer ".length);

  try {
    request.userId = verifyAccessToken(token);
    next();
  } catch {
    response.status(401).json({
      message: "Invalid or expired token",
    });
  }
};
