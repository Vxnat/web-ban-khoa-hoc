import express from "express";
import GlobalNotificationController from "../controllers/global_notification.controller.js";
import GlobalNotificationValidation from "../validations/global_notification.validation.js";
import { authenticateToken, authorize } from "../middleware/auth.js";

const router = express.Router();

router.get(
  "/",
  authenticateToken,
  GlobalNotificationController.getGlobalNotifications
);
router.get(
  "/pagination/admin",
  authenticateToken,
  authorize("admin"),
  GlobalNotificationController.getGlobalNotificationsPaginationByAdmin
);
router.get(
  "/pagination",
  authenticateToken,
  GlobalNotificationController.getGlobalNotificationsPagination
);
router.post(
  "/",
  authenticateToken,
  authorize("admin"),
  GlobalNotificationValidation.createGlobalNotification,
  GlobalNotificationController.createGlobalNotification
);
router.put("/read", authenticateToken, GlobalNotificationController.markAsRead);
router.put(
  "/:id",
  authenticateToken,
  authorize("admin"),
  GlobalNotificationValidation.updateGlobalNotification,
  GlobalNotificationController.updateGlobalNotification
);
router.delete(
  "/:id",
  authenticateToken,
  authorize("admin"),
  GlobalNotificationController.deleteGlobalNotification
);

export default router;
