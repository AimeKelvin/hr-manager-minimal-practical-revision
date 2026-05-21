import express from "express";
import { createEmployee, deleteEmployee, getEmployees } from "../controllers/employeeController.js";
import { requireAdmin } from "../middleware/auth.js";

const router = express.Router();

router.get("/", requireAdmin, getEmployees);
router.post("/", requireAdmin, createEmployee);
router.delete("/:id", requireAdmin, deleteEmployee);

export default router;
