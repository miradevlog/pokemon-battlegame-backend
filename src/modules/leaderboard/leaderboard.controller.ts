import { z } from "zod";
import type { Response } from "express";
import type { AuthenticatedRequest } from "../../middleware/require-auth.js";
import { Score } from "./score.model.js";

const createScoreSchema = z.object({
  score: z.number().min(0, { error: "Score must be a positive number" }),
  roster: z
    .array(z.string())
    .min(1, { error: "Roster must contain at least one Pokémon" }),
  runId: z.string().min(1, { error: "runId is required" }),
});

export const getLeaderboard = async (
  _request: AuthenticatedRequest,
  response: Response,
): Promise<void> => {
  const scores = await Score.find()
    .sort({ score: -1 })
    .limit(20)
    .populate("userId", "username");

  response.status(200).json({ leaderboard: scores });
};

export const createScore = async (
  request: AuthenticatedRequest,
  response: Response,
): Promise<void> => {
  const validation = createScoreSchema.safeParse(request.body);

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

  try {
    const newScore = await Score.create({
      userId: request.userId,
      score: validation.data.score,
      roster: validation.data.roster,
      runId: validation.data.runId,
    });

    response.status(201).json({
      message: "Score submitted successfully",
      score: newScore,
    });
  } catch (error: any) {
    if (error.code === 11000) {
      response.status(409).json({
        message: "This run has already been submitted",
      });
      return;
    }
    throw error;
  }
};
