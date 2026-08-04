import { asyncHandler } from "../utils/asyncHandler.js";
import { PageView } from "../models/PageView.js";

export const trackPageView = asyncHandler(async (req, res) => {
  const { path } = req.body as { path?: string };
  if (!path || typeof path !== "string") {
    res.status(400).json({ success: false, message: "path is required" });
    return;
  }

  await PageView.create({ path, referrer: req.headers.referer });
  res.status(201).json({ success: true });
});

export const getAnalyticsSummary = asyncHandler(async (_req, res) => {
  const [totalViews, topPaths] = await Promise.all([
    PageView.countDocuments(),
    PageView.aggregate([
      { $group: { _id: "$path", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
    ]),
  ]);

  res.json({ totalViews, topPaths });
});
