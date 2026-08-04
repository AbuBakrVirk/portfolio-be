import { Schema, model } from "mongoose";

export interface ISkill {
  name: string;
  level: number;
  icon?: string;
}

export interface ISkillCategory {
  id: string;
  title: string;
  description: string;
  skills: ISkill[];
}

const skillSchema = new Schema<ISkill>(
  {
    name: { type: String, required: true },
    level: { type: Number, required: true, min: 0, max: 100 },
    icon: { type: String },
  },
  { _id: false }
);

const skillCategorySchema = new Schema<ISkillCategory>(
  {
    id: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    skills: { type: [skillSchema], default: [] },
  },
  { timestamps: true }
);

export const SkillCategory = model<ISkillCategory>("SkillCategory", skillCategorySchema);
