import express from "express";
import InstructorEarningController from "../controllers/instructor_earning.controller.js";
import { authenticateToken, authorize } from "../middleware/auth.js";

const router = express.Router();

router.get(
  "/me/total-balance",
  authenticateToken,
  authorize("instructor"),
  InstructorEarningController.getMyTotalBalance
);

export default router;
