import express from "express";
import CourseCommentController from "../controllers/course_comment.controller.js";
import { authenticateToken } from "../middleware/auth.js";

const router = express.Router();

router.get("/:courseId/parent", CourseCommentController.getParentComments);
router.get("/child", CourseCommentController.getChildComments);
router.post("/", authenticateToken, CourseCommentController.createComment);
router.put("/:id", authenticateToken, CourseCommentController.updateComment);
router.delete("/:id", authenticateToken, CourseCommentController.deleteComment);

export default router;
