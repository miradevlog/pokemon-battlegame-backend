import jwt from "jsonwebtoken";

import { env } from "../../config/env.js";

export const createAccessToken = (userId: string): string => {
  return jwt.sign(
    {
      sub: userId,
    },
    env.JWT_SECRET,
    {
      expiresIn: "1h",
    },
  );
};

export const verifyAccessToken = (token: string): string => {
  const payload = jwt.verify(token, env.JWT_SECRET);

  if (typeof payload === "string" || typeof payload.sub !== "string") {
    throw new Error("Token does not contain a valid user ID");
  }

  return payload.sub;
};
