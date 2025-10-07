import express from "express";
import CartController from "../controllers/cart.controller.js";
import CartValidation from "../validations/cart.validation.js";
import { authenticateToken } from "../middleware/auth.js";

const router = express.Router();

router.get("/me", authenticateToken, CartController.getMyCart);
router.post(
  "/",
  authenticateToken,
  CartValidation.createCartItem,
  CartController.createCartItem
);
router.delete(
  "/",
  authenticateToken,
  CartValidation.deleteCartItem,
  CartController.deleteCartItem
);

export default router;
