import express from "express";
import InstructorController from "../controllers/instructor.controller.js";
import {
  authenticateToken,
  optionalAuth,
  authorize,
} from "../middleware/auth.js";

const router = express.Router();

router.get(
  "/dashboard",
  authenticateToken,
  authorize("instructor"),
  InstructorController.getMyDashboard
);
router.get(
  "/my-instructors",
  authenticateToken,
  InstructorController.getMyInstructors
);
router.get("/:instructorId/info", InstructorController.getInstructorInfo);
router.get(
  "/:instructorId/courses",
  optionalAuth,
  InstructorController.getCoursesByInstructorId
);
router.get(
  "/course/:courseId/students",
  authenticateToken,
  InstructorController.getMyStudents
);

export default router;
