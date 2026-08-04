import { Schema, model } from "mongoose";

export interface ISpeakingEngagement {
  title: string;
  event: string;
  date: string;
  location?: string;
  link?: string;
  description?: string;
}

const speakingEngagementSchema = new Schema<ISpeakingEngagement>(
  {
    title: { type: String, required: true },
    event: { type: String, required: true },
    date: { type: String, required: true },
    location: { type: String },
    link: { type: String },
    description: { type: String },
  },
  { timestamps: true }
);

export const SpeakingEngagement = model<ISpeakingEngagement>(
  "SpeakingEngagement",
  speakingEngagementSchema
);
