import express from "express";
import AdminController from "../controllers/admin.controller.js";
import { authenticateToken, authorize } from "../middleware/auth.js";

const router = express.Router();

router.get(
  "/dashboard",
  authenticateToken,
  authorize("admin"),
  AdminController.getMyDashboard
);

export default router;
