import express from "express";
import BannerController from "../controllers/banner.controller.js";
import BannerValidation from "../validations/banner.validation.js";
import { authenticateToken, authorize } from "../middleware/auth.js";

const router = express.Router();

router.get(
  "/",
  authenticateToken,
  authorize("admin"),
  BannerController.getAllBanners
);
router.get("/active", BannerController.getAllActiveBanners);
router.post(
  "/",
  authenticateToken,
  authorize("admin"),
  BannerValidation.createBanner,
  BannerController.createBanner
);
router.put(
  "/order",
  authenticateToken,
  authorize("admin"),
  BannerController.updateOrderBanners
);
router.put(
  "/:id",
  authenticateToken,
  authorize("admin"),
  BannerValidation.updateBanner,
  BannerController.updateBanner
);
router.delete(
  "/:id",
  authenticateToken,
  authorize("admin"),
  BannerController.deleteBanner
);
export default router;
