import bcrypt from "bcryptjs";
import type { Request, Response } from "express";

import { registerSchema } from "./auth.schemas.js";
import { User } from "./user.model.js";

export const register = async (
  request: Request,
  response: Response,
): Promise<void> => {
  const validation = registerSchema.safeParse(request.body);

  if (!validation.success) {
    response.status(400).json({
      message: "Validation failed",
      errors: validation.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });

    return;
  }

  const { email, password } = validation.data;

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    response.status(409).json({
      message: "An account with this email already exists",
    });

    return;
  }

  const passwordHash = await bcrypt.hash(password, 12);

  const user = await User.create({
    email,
    passwordHash,
  });

  response.status(201).json({
    message: "Registration successful",
    user: {
      id: user._id,
      email: user.email,
    },
  });
};
