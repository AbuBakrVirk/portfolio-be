import { Schema, model } from "mongoose";

export interface IQaProject {
  id: string;
  title: string;
  role: string;
  summary: string;
  focusAreas: string[];
  achievements: string[];
  tools: string[];
}

const qaProjectSchema = new Schema<IQaProject>(
  {
    id: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    role: { type: String, required: true },
    summary: { type: String, required: true },
    focusAreas: { type: [String], default: [] },
    achievements: { type: [String], default: [] },
    tools: { type: [String], default: [] },
  },
  { timestamps: true }
);

export const QaProject = model<IQaProject>("QaProject", qaProjectSchema);
