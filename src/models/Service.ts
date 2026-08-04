import { Schema, model } from "mongoose";

export interface IService {
  id: string;
  title: string;
  description: string;
  icon: string;
  deliverables: string[];
}

const serviceSchema = new Schema<IService>(
  {
    id: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    icon: { type: String, required: true },
    deliverables: { type: [String], default: [] },
  },
  { timestamps: true }
);

export const Service = model<IService>("Service", serviceSchema);
