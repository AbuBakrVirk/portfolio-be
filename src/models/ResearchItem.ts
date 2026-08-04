import { Schema, model } from "mongoose";

export interface IResearchItem {
  title: string;
  description: string;
  area: string;
  link?: string;
  date: string;
}

const researchItemSchema = new Schema<IResearchItem>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    area: { type: String, required: true },
    link: { type: String },
    date: { type: String, required: true },
  },
  { timestamps: true }
);

export const ResearchItem = model<IResearchItem>("ResearchItem", researchItemSchema);
