import express from "express";
import WithdrawRequestController from "../controllers/withdraw_request.controller.js";
import WithdrawRequestValidation from "../validations/withdraw_request.validation.js";
import { authenticateToken, authorize } from "../middleware/auth.js";

const router = express.Router();

router.get(
  "/me",
  authenticateToken,
  authorize("instructor"),
  WithdrawRequestController.getMyWithdrawRequests
);
router.post(
  "/",
  authenticateToken,
  authorize("instructor"),
  WithdrawRequestValidation.createWithdrawRequest,
  WithdrawRequestController.createWithdrawRequest
);
router.delete(
  "/:id",
  authenticateToken,
  authorize("instructor"),
  WithdrawRequestController.deleteWithdrawRequest
);

export default router;
