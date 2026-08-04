import { asyncHandler } from "../utils/asyncHandler.js";
import { SocialLink } from "../models/SocialLink.js";
import { ContactInfo } from "../models/ContactInfo.js";

export const getSocials = asyncHandler(async (_req, res) => {
  const [socialLinks, contactDetails] = await Promise.all([
    SocialLink.find().sort({ createdAt: 1 }).lean(),
    ContactInfo.findOne().sort({ createdAt: 1 }).lean(),
  ]);
  res.json({ socialLinks, contactDetails });
});
