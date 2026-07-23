import { Schema, model, Types } from "mongoose";

export interface IScore {
  userId: Types.ObjectId;
  score: number;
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
  date: {
    type: Date,
    default: Date.now,
  },
});
scoreSchema.index({ score: -1 });

export const Score = model<IScore>("Score", scoreSchema);
