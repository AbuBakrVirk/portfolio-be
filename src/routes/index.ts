import { Router } from "express";
import { getHealth } from "../controllers/health.controller.js";
import { contentRouter } from "./content.routes.js";
import { contactRouter } from "./contact.routes.js";
import { authRouter } from "./auth.routes.js";
import { githubRouter } from "./github.routes.js";
import { analyticsRouter } from "./analytics.routes.js";
import { blogRouter } from "./blog.routes.js";
import { makeCrudRouter } from "../controllers/makeCrudRouter.js";
import { Certification } from "../models/Certification.js";
import { ResearchItem } from "../models/ResearchItem.js";
import { Publication } from "../models/Publication.js";
import { Testimonial } from "../models/Testimonial.js";
import { SpeakingEngagement } from "../models/SpeakingEngagement.js";

export const apiRouter = Router();

apiRouter.get("/health", getHealth);
apiRouter.use("/contact", contactRouter);
apiRouter.use("/auth", authRouter);
apiRouter.use("/github", githubRouter);
apiRouter.use("/analytics", analyticsRouter);
apiRouter.use("/blog", blogRouter);
apiRouter.use("/certifications", makeCrudRouter(Certification));
apiRouter.use("/research", makeCrudRouter(ResearchItem));
apiRouter.use("/publications", makeCrudRouter(Publication));
apiRouter.use("/testimonials", makeCrudRouter(Testimonial));
apiRouter.use("/speaking", makeCrudRouter(SpeakingEngagement));
apiRouter.use(contentRouter);
