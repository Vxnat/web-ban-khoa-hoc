import express from "express";
import FavoriteCourseController from "../controllers/favorite_course.controller.js";
import { authenticateToken } from "../middleware/auth.js";

const router = express.Router();

router.get(
  "/me",
  authenticateToken,
  FavoriteCourseController.getMyFavoriteCourses
);
router.post(
  "/:courseId",
  authenticateToken,
  FavoriteCourseController.createFavoriteCourse
);
router.delete(
  "/:courseId",
  authenticateToken,
  FavoriteCourseController.deleteFavoriteCourse
);

export default router;
