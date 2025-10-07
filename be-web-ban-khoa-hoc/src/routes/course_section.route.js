import express from "express";
import CourseSectionController from "../controllers/course_section.controller.js";
import CourseSectionValidation from "../validations/course_section.validation.js";
import { authenticateToken } from "../middleware/auth.js";

const router = express.Router();

router.post(
  "/",
  authenticateToken,
  CourseSectionValidation.createCourseSection,
  CourseSectionController.createSection
);
router.put("/order", authenticateToken, CourseSectionController.updateOrder);
router.put(
  "/:id",
  authenticateToken,
  CourseSectionValidation.updateCourseSection,
  CourseSectionController.updateSection
);
router.delete("/:id", authenticateToken, CourseSectionController.deleteSection);

export default router;
