import { z } from "zod";

const usernameSchema = z
  .string()
  .trim()
  .min(3, {
    error: "Username must contain at least 3 characters",
  })
  .max(20, {
    error: "Username must contain at most 20 characters",
  })
  .regex(/^[a-zA-Z0-9_-]+$/, {
    error:
      "Username may only contain letters, numbers, underscores and hyphens",
  })
  .toLowerCase();

const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .pipe(
    z.email({
      error: "Please enter a valid email address",
    }),
  );

const passwordSchema = z
  .string()
  .min(8, {
    error: "Password must contain at least 8 characters",
  })
  .max(128, {
    error: "Password must contain at most 128 characters",
  });

export const registerSchema = z.object({
  username: usernameSchema,
  email: emailSchema,
  password: passwordSchema,
});

export const loginSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});
