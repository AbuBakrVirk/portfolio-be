import { Router } from "express";
import { createContactMessage, listContactMessages } from "../controllers/contact.controller.js";
import { validate } from "../middleware/validate.js";
import { contactSchema } from "../validations/contact.js";
import { contactRateLimiter } from "../middleware/rateLimiter.js";
import { requireAuth } from "../middleware/requireAuth.js";

export const contactRouter = Router();

contactRouter.post("/", contactRateLimiter, validate(contactSchema), createContactMessage);
contactRouter.get("/", requireAuth, listContactMessages);
