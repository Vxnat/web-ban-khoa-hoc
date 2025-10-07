import express from "express";
import LectureProgressController from "../controllers/lecture_progress.controller.js";
import { authenticateToken } from "../middleware/auth.js";

const router = express.Router();

router.post(
  "/upsert",
  authenticateToken,
  LectureProgressController.upsertLectureProgress
);

export default router;
