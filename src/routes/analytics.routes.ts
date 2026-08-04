import { Router } from "express";
import { trackPageView, getAnalyticsSummary } from "../controllers/analytics.controller.js";
import { requireAuth } from "../middleware/requireAuth.js";
import { analyticsRateLimiter } from "../middleware/rateLimiter.js";

export const analyticsRouter = Router();

analyticsRouter.post("/pageview", analyticsRateLimiter, trackPageView);
analyticsRouter.get("/summary", requireAuth, getAnalyticsSummary);
