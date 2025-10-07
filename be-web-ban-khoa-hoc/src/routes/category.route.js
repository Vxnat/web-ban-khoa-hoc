import express from "express";
import CategoryController from "../controllers/category.controller.js";
import CategoryValidation from "../validations/category.validation.js";
import { authenticateToken, authorize } from "../middleware/auth.js";

const router = express.Router();

router.get("/", CategoryController.getAllCategories);
router.get("/tree", CategoryController.getCategoryTree);
router.get("/:id/related", CategoryController.getRelatedCategories);
router.post(
  "/",
  authenticateToken,
  authorize("admin"),
  CategoryValidation.createCategory,
  CategoryController.createCategory
);
router.put(
  "/:id",
  authenticateToken,
  authorize("admin"),
  CategoryValidation.updateCategory,
  CategoryController.updateCategory
);
router.delete(
  "/:id",
  authenticateToken,
  authorize("admin"),
  CategoryController.deleteCategory
);

export default router;
