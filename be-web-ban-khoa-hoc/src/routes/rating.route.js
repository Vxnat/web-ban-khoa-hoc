import express from "express";
import RatingController from "../controllers/rating.controller.js";
import RatingValidation from "../validations/rating.validation.js";
import { authenticateToken } from "../middleware/auth.js";

const router = express.Router();

router.get("/course/:courseId", RatingController.getRatingsByCourseId);
router.get(
  "/course/:courseId/stats",
  RatingController.getRatingStatsByCourseId
);
router.get(
  "/course/:id/check-rated",
  authenticateToken,
  RatingController.checkUserRatedCourse
);
router.post(
  "/course/:id/rate",
  authenticateToken,
  RatingValidation.createRating,
  RatingController.createRating
);

export default router;
