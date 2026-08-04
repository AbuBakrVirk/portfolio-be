import { Schema, model } from "mongoose";

export type TimelineCategory = "education" | "project" | "skill" | "milestone";

export interface ITimelineEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  category: TimelineCategory;
}

const timelineEventSchema = new Schema<ITimelineEvent>(
  {
    id: { type: String, required: true, unique: true },
    date: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: {
      type: String,
      enum: ["education", "project", "skill", "milestone"],
      required: true,
    },
  },
  { timestamps: true }
);

export const TimelineEvent = model<ITimelineEvent>("TimelineEvent", timelineEventSchema);
