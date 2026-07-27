import { Router } from "express";

import { requireAuth } from "../../middleware/require-auth.js";
import { createScore, getLeaderboard } from "./leaderboard.controller.js";

export const leaderboardRouter = Router();

leaderboardRouter.use(requireAuth);

leaderboardRouter.get("/", getLeaderboard);
leaderboardRouter.post("/", createScore);
