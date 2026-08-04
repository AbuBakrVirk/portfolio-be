import { Schema, model } from "mongoose";

export type ProjectCategory = "fullstack" | "frontend" | "backend" | "qa";

export interface IProject {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  category: ProjectCategory;
  tech: string[];
  features?: string[];
  image?: string;
  isPlaceholderImage?: boolean;
  liveUrl?: string | null;
  repoUrl?: string | null;
  featured?: boolean;
  year?: string;
}

const projectSchema = new Schema<IProject>(
  {
    id: { type: String, required: true, unique: true },
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    summary: { type: String, required: true },
    description: { type: String, required: true },
    category: {
      type: String,
      enum: ["fullstack", "frontend", "backend", "qa"],
      required: true,
    },
    tech: { type: [String], default: [] },
    features: { type: [String], default: [] },
    image: { type: String },
    isPlaceholderImage: { type: Boolean, default: false },
    liveUrl: { type: String, default: null },
    repoUrl: { type: String, default: null },
    featured: { type: Boolean, default: false },
    year: { type: String },
  },
  { timestamps: true }
);

export const Project = model<IProject>("Project", projectSchema);
