import { Router } from "express";
import { getGithubStats, getGithubRepos } from "../controllers/github.controller.js";

export const githubRouter = Router();

githubRouter.get("/stats", getGithubStats);
githubRouter.get("/repos", getGithubRepos);
