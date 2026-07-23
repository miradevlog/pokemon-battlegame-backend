import { Router } from "express";
import { createScore, getLeaderboard } from "./leaderboard.controller.js";
import { requireAuth } from "./require-auth.js";

export const leaderboardRouter = Router();

leaderboardRouter.get("/", getLeaderboard);
leaderboardRouter.post("/", requireAuth, createScore);
