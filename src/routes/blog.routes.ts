import { Router } from "express";
import {
  listBlogPosts,
  getBlogPostBySlug,
  listAllBlogPosts,
  createBlogPost,
  updateBlogPost,
  deleteBlogPost,
} from "../controllers/blog.controller.js";
import { requireAuth } from "../middleware/requireAuth.js";

export const blogRouter = Router();

blogRouter.get("/admin/all", requireAuth, listAllBlogPosts);
blogRouter.get("/:slug", getBlogPostBySlug);
blogRouter.get("/", listBlogPosts);
blogRouter.post("/", requireAuth, createBlogPost);
blogRouter.put("/:id", requireAuth, updateBlogPost);
blogRouter.delete("/:id", requireAuth, deleteBlogPost);
