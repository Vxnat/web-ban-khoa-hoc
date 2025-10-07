import express from "express";
import CourseController from "../controllers/course.controller.js";
import CourseValidation from "../validations/course.validation.js";
import {
  optionalAuth,
  authenticateToken,
  authorize,
} from "../middleware/auth.js";

const router = express.Router();

router.get(
  "/",
  authenticateToken,
  authorize("admin"),
  CourseController.getAllCourses
);
router.get("/me", authenticateToken, CourseController.getMyCourses);
router.get("/top", optionalAuth, CourseController.getTopCourses);
router.get(
  "/user-enrolled",
  optionalAuth,
  CourseController.getUserEnrolledCourses
);
router.get("/new", optionalAuth, CourseController.getNewCourses);
router.get("/search", optionalAuth, CourseController.searchCourse);
router.get("/related", optionalAuth, CourseController.getRelatedCourses);
router.get("/:id", CourseController.getCourseById);
router.get("/:slug/detail", optionalAuth, CourseController.getCourseDetail);
router.get(
  "/:id/content",
  authenticateToken,
  CourseController.getCourseContent
);
router.post(
  "/",
  authenticateToken,
  CourseValidation.createCourse,
  CourseController.createCourse
);
router.put(
  "/:id",
  authenticateToken,
  CourseValidation.updateCourse,
  CourseController.updateCourse
);
router.put(
  "/:id/approve",
  authenticateToken,
  authorize("admin"),
  CourseController.approveCourse
);
router.put(
  "/:id/block",
  authenticateToken,
  authorize("admin"),
  CourseController.blockCourse
);
router.put(
  "/:id/unblock",
  authenticateToken,
  authorize("admin"),
  CourseController.unblockCourse
);
router.put(
  "/:id/reject",
  authenticateToken,
  authorize("admin"),
  CourseController.rejectCourse
);
router.put(
  "/:id/pending",
  authenticateToken,
  authorize("instructor", "admin"),
  CourseController.pendingCourse
);
router.delete(
  "/:id",
  authenticateToken,
  authorize("instructor"),
  CourseController.deleteCourse
);

export default router;
