import express from "express";
import UserNotificationController from "../controllers/user_notification.controller.js";
import { authenticateToken } from "../middleware/auth.js";

const router = express.Router();

router.get(
  "/me",
  authenticateToken,
  UserNotificationController.getMyNotifications
);
router.get(
  "/me/pagination",
  authenticateToken,
  UserNotificationController.getMyNotificationsPagination
);
router.put("/read", authenticateToken, UserNotificationController.markAsRead);

export default router;
