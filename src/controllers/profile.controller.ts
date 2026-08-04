import { asyncHandler } from "../utils/asyncHandler.js";
import { Profile } from "../models/Profile.js";

export const getProfile = asyncHandler(async (_req, res) => {
  const profile = await Profile.findOne().sort({ createdAt: 1 }).lean();
  res.json(profile);
});
