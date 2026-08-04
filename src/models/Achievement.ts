import { Schema, model } from "mongoose";

export interface IAchievement {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  icon: string;
}

const achievementSchema = new Schema<IAchievement>(
  {
    id: { type: String, required: true, unique: true },
    label: { type: String, required: true },
    value: { type: Number, required: true },
    suffix: { type: String },
    icon: { type: String, required: true },
  },
  { timestamps: true }
);

export const Achievement = model<IAchievement>("Achievement", achievementSchema);
