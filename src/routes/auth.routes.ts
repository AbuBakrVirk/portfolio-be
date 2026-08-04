import { Router } from "express";
import { login, getMe } from "../controllers/auth.controller.js";
import { validate } from "../middleware/validate.js";
import { loginSchema } from "../validations/auth.js";
import { authRateLimiter } from "../middleware/rateLimiter.js";
import { requireAuth } from "../middleware/requireAuth.js";

export const authRouter = Router();

authRouter.post("/login", authRateLimiter, validate(loginSchema), login);
authRouter.get("/me", requireAuth, getMe);
