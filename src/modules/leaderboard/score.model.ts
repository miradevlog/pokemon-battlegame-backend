import { Schema, model, Types } from "mongoose";

export interface IScore {
  userId: Types.ObjectId;
  score: number;
  roster: string[];
  runId: string;
  date: Date;
}

const scoreSchema = new Schema<IScore>({
  userId: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: [true, "userId is required"],
  },
  score: {
    type: Number,
    required: [true, "Score is required"],
    min: [0, "Score must be a positive number"],
  },
  roster: {
    type: [String],
    required: [true, "Roster is required"],
    validate: {
      validator: (arr: string[]) => arr.length > 0,
      message: "Roster must contain at least one Pokémon",
    },
  },
  runId: {
    type: String,
    required: [true, "runId is required"],
    unique: true,
    sparse: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
});
scoreSchema.index({ score: -1 });

export const Score = model<IScore>("Score", scoreSchema);
