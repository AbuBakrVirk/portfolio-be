import { Schema, model } from "mongoose";

export type ExperienceType = "education" | "work" | "project" | "milestone";

export interface IExperience {
  id: string;
  role: string;
  organization: string;
  type: ExperienceType;
  start: string;
  end: string;
  location?: string;
  description: string;
  highlights?: string[];
}

const experienceSchema = new Schema<IExperience>(
  {
    id: { type: String, required: true, unique: true },
    role: { type: String, required: true },
    organization: { type: String, required: true },
    type: {
      type: String,
      enum: ["education", "work", "project", "milestone"],
      required: true,
    },
    start: { type: String, required: true },
    end: { type: String, required: true },
    location: { type: String },
    description: { type: String, required: true },
    highlights: { type: [String], default: [] },
  },
  { timestamps: true }
);

export const Experience = model<IExperience>("Experience", experienceSchema);
