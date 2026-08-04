import { Router } from "express";
import type { Model } from "mongoose";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { requireAuth } from "../middleware/requireAuth.js";

// Generic admin-managed resource router: public reads, JWT-protected writes.
// Used for the simple CMS content types (certifications, research items,
// publications, testimonials, speaking engagements) that don't need any
// bespoke logic beyond list/get/create/update/delete.
export function makeCrudRouter<T>(model: Model<T>) {
  const router = Router();

  router.get(
    "/",
    asyncHandler(async (_req, res) => {
      const docs = await model.find().sort({ createdAt: -1 }).lean();
      res.json(docs);
    })
  );

  router.get(
    "/:id",
    asyncHandler(async (req, res) => {
      const doc = await model.findById(req.params.id).lean();
      if (!doc) throw new ApiError(404, "Not found");
      res.json(doc);
    })
  );

  router.post(
    "/",
    requireAuth,
    asyncHandler(async (req, res) => {
      const doc = await model.create(req.body);
      res.status(201).json(doc);
    })
  );

  router.put(
    "/:id",
    requireAuth,
    asyncHandler(async (req, res) => {
      const doc = await model.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      });
      if (!doc) throw new ApiError(404, "Not found");
      res.json(doc);
    })
  );

  router.delete(
    "/:id",
    requireAuth,
    asyncHandler(async (req, res) => {
      const doc = await model.findByIdAndDelete(req.params.id);
      if (!doc) throw new ApiError(404, "Not found");
      res.json({ success: true });
    })
  );

  return router;
}
