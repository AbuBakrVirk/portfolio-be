import { Schema, model } from "mongoose";

export interface IPublication {
  title: string;
  venue: string;
  link?: string;
  date: string;
  description?: string;
}

const publicationSchema = new Schema<IPublication>(
  {
    title: { type: String, required: true },
    venue: { type: String, required: true },
    link: { type: String },
    date: { type: String, required: true },
    description: { type: String },
  },
  { timestamps: true }
);

export const Publication = model<IPublication>("Publication", publicationSchema);
