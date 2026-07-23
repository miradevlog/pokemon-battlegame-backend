import { z } from "zod";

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
  email: emailSchema,
  password: passwordSchema,
});

export const loginSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});
