import express from "express";
import { createUser, deleteUser, getUsers } from "../controllers/userController.js";
import { requireAdmin } from "../middleware/auth.js";

const router = express.Router();

router.get("/", requireAdmin, getUsers);
router.post("/", requireAdmin, createUser);
router.delete("/:id", requireAdmin, deleteUser);

export default router;
