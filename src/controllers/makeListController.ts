import type { Model } from "mongoose";
import type { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";

// Shared read-only "list everything" controller for the simple content
// resources (projects, skills, services, etc.) — they all follow the same
// shape: return every document, oldest (i.e. seeded) first.
export function makeListController<T>(model: Model<T>) {
  return asyncHandler(async (_req: Request, res: Response) => {
    const docs = await model.find().sort({ createdAt: 1 }).lean();
    res.json(docs);
  });
}
