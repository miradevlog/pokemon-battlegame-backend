import bcrypt from "bcryptjs";
import type { Request, Response } from "express";

import { loginSchema, registerSchema } from "./auth.schemas.js";
import { createAccessToken } from "./auth.token.js";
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

  const { username, email, password } = validation.data;

  const [existingEmail, existingUsername] = await Promise.all([
    User.exists({ email }),
    User.exists({ username }),
  ]);

  if (existingEmail) {
    response.status(409).json({
      message: "An account with this email already exists",
    });

    return;
  }

  if (existingUsername) {
    response.status(409).json({
      message: "This username is already taken",
    });

    return;
  }

  const passwordHash = await bcrypt.hash(password, 12);

  const user = await User.create({
    username,
    email,
    passwordHash,
  });

  response.status(201).json({
    message: "Registration successful",
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
    },
  });
};

export const login = async (
  request: Request,
  response: Response,
): Promise<void> => {
  const validation = loginSchema.safeParse(request.body);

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

  const user = await User.findOne({ email });

  if (!user) {
    response.status(401).json({
      message: "Invalid email or password",
    });

    return;
  }

  const passwordIsCorrect = await bcrypt.compare(password, user.passwordHash);

  if (!passwordIsCorrect) {
    response.status(401).json({
      message: "Invalid email or password",
    });

    return;
  }

  const token = createAccessToken(user._id.toString());

  response.status(200).json({
    message: "Login successful",
    token,
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
    },
  });
};
