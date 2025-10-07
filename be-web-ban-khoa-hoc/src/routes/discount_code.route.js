import express from "express";
import DiscountCodeController from "../controllers/discount_code.controller.js";
import DiscountCodeValidation from "../validations/discount_code.validation.js";
import { authenticateToken, authorize } from "../middleware/auth.js";

const router = express.Router();

router.get(
  "/apply",
  authenticateToken,
  DiscountCodeController.applyDiscountCode
);
router.get(
  "/me",
  authenticateToken,
  authorize("instructor"),
  DiscountCodeController.getMyDiscountCodes
);
router.post(
  "/",
  authenticateToken,
  authorize("instructor"),
  DiscountCodeValidation.createDiscountCode,
  DiscountCodeController.createDiscountCode
);
router.put(
  "/:id",
  authenticateToken,
  authorize("instructor"),
  DiscountCodeValidation.updateDiscountCode,
  DiscountCodeController.updateDiscountCode
);
router.delete(
  "/:id",
  authenticateToken,
  authorize("instructor"),
  DiscountCodeController.deleteDiscountCode
);

export default router;
