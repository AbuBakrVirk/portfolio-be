import bcrypt from "bcryptjs";
import { connectDB } from "../config/db.js";
import { env } from "../config/env.js";
import { Profile } from "../models/Profile.js";
import { SocialLink } from "../models/SocialLink.js";
import { ContactInfo } from "../models/ContactInfo.js";
import { Project } from "../models/Project.js";
import { QaProject } from "../models/QaProject.js";
import { Experience } from "../models/Experience.js";
import { SkillCategory } from "../models/SkillCategory.js";
import { Service } from "../models/Service.js";
import { Achievement } from "../models/Achievement.js";
import { TimelineEvent } from "../models/TimelineEvent.js";
import { User } from "../models/User.js";

import { profileSeed } from "./data/profile.js";
import { socialLinksSeed, contactInfoSeed } from "./data/socials.js";
import { projectsSeed } from "./data/projects.js";
import { qaProjectsSeed } from "./data/qaProjects.js";
import { experienceSeed } from "./data/experience.js";
import { skillCategoriesSeed } from "./data/skills.js";
import { servicesSeed } from "./data/services.js";
import { achievementsSeed } from "./data/achievements.js";
import { timelineEventsSeed } from "./data/timeline.js";

async function upsertByField<T extends Record<string, unknown>>(
  model: { findOneAndUpdate: Function },
  field: string,
  docs: T[]
) {
  for (const doc of docs) {
    await model.findOneAndUpdate({ [field]: doc[field] }, doc, {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true,
    });
  }
}

async function upsertSingleton<T extends Record<string, unknown>>(
  model: { findOneAndUpdate: Function },
  doc: T
) {
  await model.findOneAndUpdate({}, doc, {
    upsert: true,
    new: true,
    setDefaultsOnInsert: true,
  });
}

async function seed() {
  await connectDB();

  console.log("[seed] Seeding content...");
  await upsertSingleton(Profile, profileSeed);
  await upsertSingleton(ContactInfo, contactInfoSeed);
  await upsertByField(SocialLink, "id", socialLinksSeed);
  await upsertByField(Project, "id", projectsSeed);
  await upsertByField(QaProject, "id", qaProjectsSeed);
  await upsertByField(Experience, "id", experienceSeed);
  await upsertByField(SkillCategory, "id", skillCategoriesSeed);
  await upsertByField(Service, "id", servicesSeed);
  await upsertByField(Achievement, "id", achievementsSeed);
  await upsertByField(TimelineEvent, "id", timelineEventsSeed);

  console.log("[seed] Ensuring admin user...");
  const existingAdmin = await User.findOne({ email: env.ADMIN_EMAIL.toLowerCase() });
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(env.ADMIN_PASSWORD, 10);
    await User.create({
      name: "Admin",
      email: env.ADMIN_EMAIL.toLowerCase(),
      passwordHash,
      role: "admin",
    });
    console.log(`[seed] Created admin user: ${env.ADMIN_EMAIL}`);
  } else {
    console.log("[seed] Admin user already exists, skipping.");
  }

  console.log("[seed] Done.");
  process.exit(0);
}

seed().catch((error) => {
  console.error("[seed] Failed:", error);
  process.exit(1);
});
