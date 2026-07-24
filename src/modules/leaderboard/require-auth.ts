import jwt from "jsonwebtoken";
import type { NextFunction, Request, Response } from "express";
import { env } from "../../config/env.js";

// TEMPORARY: replace with the shared verifyAccessToken helper once
// auth.token.ts exposes one (see "Create token verification helper" card).
export interface AuthenticatedRequest extends Request {
  userId?: string;
}

export const requireAuth = (
  request: AuthenticatedRequest,
  response: Response,
  next: NextFunction,
): void => {
  const header = request.headers.authorization;

  if (!header?.startsWith("Bearer ")) {
    response
      .status(401)
      .json({ message: "Missing or invalid Authorization header" });
    return;
  }

  const token = header.slice("Bearer ".length);

  try {
    const payload = jwt.verify(token, env.JWT_SECRET) as { sub: string };
    request.userId = payload.sub;
    next();
  } catch {
    response.status(401).json({ message: "Invalid or expired token" });
  }
};
