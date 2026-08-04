import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { BlogPost } from "../models/BlogPost.js";

function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const listBlogPosts = asyncHandler(async (_req, res) => {
  const posts = await BlogPost.find({ published: true }).sort({ publishedAt: -1 }).lean();
  res.json(posts);
});

export const getBlogPostBySlug = asyncHandler(async (req, res) => {
  const post = await BlogPost.findOne({ slug: req.params.slug, published: true }).lean();
  if (!post) throw new ApiError(404, "Post not found");
  res.json(post);
});

export const listAllBlogPosts = asyncHandler(async (_req, res) => {
  const posts = await BlogPost.find().sort({ createdAt: -1 }).lean();
  res.json(posts);
});

export const createBlogPost = asyncHandler(async (req, res) => {
  const body = { ...req.body };
  if (!body.slug && body.title) body.slug = slugify(body.title);
  const post = await BlogPost.create(body);
  res.status(201).json(post);
});

export const updateBlogPost = asyncHandler(async (req, res) => {
  const post = await BlogPost.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!post) throw new ApiError(404, "Post not found");
  res.json(post);
});

export const deleteBlogPost = asyncHandler(async (req, res) => {
  const post = await BlogPost.findByIdAndDelete(req.params.id);
  if (!post) throw new ApiError(404, "Post not found");
  res.json({ success: true });
});
