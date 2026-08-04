import { Schema, model } from "mongoose";

export interface IPageView {
  path: string;
  timestamp: Date;
  referrer?: string;
}

const pageViewSchema = new Schema<IPageView>({
  path: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
  referrer: { type: String },
});

pageViewSchema.index({ path: 1, timestamp: -1 });

export const PageView = model<IPageView>("PageView", pageViewSchema);
