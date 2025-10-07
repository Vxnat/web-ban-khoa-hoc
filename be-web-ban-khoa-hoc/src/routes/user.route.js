import express from "express";
import UserController from "../controllers/user.controller.js";
import UserValidation from "../validations/user.validation.js";
import { authenticateToken, authorize } from "../middleware/auth.js";

const router = express.Router();

router.get(
  "/",
  authenticateToken,
  authorize("admin"),
  UserController.getAllUsers
);
router.get("/me", authenticateToken, UserController.getMyInfo);
router.get(
  "/registrations-by-year",
  authenticateToken,
  authorize("admin"),
  UserController.getRegistrationsByYear
);
router.get(
  "/rate",
  authenticateToken,
  authorize("admin"),
  UserController.getUserRate
);
router.put(
  "/",
  authenticateToken,
  UserValidation.updateUser,
  UserController.updateUser
);
router.put(
  "/role",
  authenticateToken,
  authorize("admin"),
  UserController.updateUserRole
);
router.put(
  "/status",
  authenticateToken,
  authorize("admin"),
  UserController.updateUserStatus
);

export default router;
