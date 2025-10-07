import express from "express";
import CourseLectureController from "../controllers/course_lecture.controller.js";
import CourseLectureValidation from "../validations/course_lecture.validation.js";
import { authenticateToken } from "../middleware/auth.js";

const router = express.Router();

router.post(
  "/",
  authenticateToken,
  CourseLectureValidation.createCourseLecture,
  CourseLectureController.createLecture
);
router.put("/order", authenticateToken, CourseLectureController.updateOrder);
router.put(
  "/:id",
  authenticateToken,
  CourseLectureValidation.updateCourseLecture,
  CourseLectureController.updateLecture
);
router.delete("/:id", authenticateToken, CourseLectureController.deleteLecture);

export default router;
