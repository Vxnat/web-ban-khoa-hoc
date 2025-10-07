import express from "express";
import CourseEnrollmentController from "../controllers/course_enrollment.js";
import { authenticateToken } from "../middleware/auth.js";

const router = express.Router();

router.get(
  "/me",
  authenticateToken,
  CourseEnrollmentController.getMyCourseEnrollments
);

export default router;
