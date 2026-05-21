import express from "express";
import { createPost, deletePost, getPosts } from "../controllers/postController.js";
import { requireAdmin } from "../middleware/auth.js";

const router = express.Router();

router.get("/", requireAdmin, getPosts);
router.post("/", requireAdmin, createPost);
router.delete("/:id", requireAdmin, deletePost);

export default router;
