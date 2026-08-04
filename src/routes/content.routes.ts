import { Router } from "express";
import { makeListController } from "../controllers/makeListController.js";
import { Project } from "../models/Project.js";
import { QaProject } from "../models/QaProject.js";
import { Experience } from "../models/Experience.js";
import { SkillCategory } from "../models/SkillCategory.js";
import { Service } from "../models/Service.js";
import { Achievement } from "../models/Achievement.js";
import { TimelineEvent } from "../models/TimelineEvent.js";
import { getProfile } from "../controllers/profile.controller.js";
import { getSocials } from "../controllers/socials.controller.js";

export const contentRouter = Router();

contentRouter.get("/profile", getProfile);
contentRouter.get("/socials", getSocials);
contentRouter.get("/projects", makeListController(Project));
contentRouter.get("/qa-projects", makeListController(QaProject));
contentRouter.get("/experience", makeListController(Experience));
contentRouter.get("/skills", makeListController(SkillCategory));
contentRouter.get("/services", makeListController(Service));
contentRouter.get("/achievements", makeListController(Achievement));
contentRouter.get("/timeline", makeListController(TimelineEvent));
