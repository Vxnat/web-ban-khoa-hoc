import express from "express";
import PaymentController from "../controllers/payment.controller.js";
import PaymentValidation from "../validations/payment.validation.js";
import { authenticateToken, authorize } from "../middleware/auth.js";

const router = express.Router();

// Lay du lieu
router.get("/me", authenticateToken, PaymentController.getMyPayments);
router.get("/me/revenues", authenticateToken, PaymentController.getMyRevenues);
router.get(
  "/me/total-revenues",
  authenticateToken,
  authorize("instructor"),
  PaymentController.getMyTotalRevenues
);
router.get(
  "/me/revenues-by-year",
  authenticateToken,
  authorize("instructor"),
  PaymentController.getMyRevenuesByYear
);
router.get(
  "/me/revenues-by-course",
  authenticateToken,
  authorize("instructor"),
  PaymentController.getMyRevenuesByCourse
);
// Lay du lieu (admin)
router.get(
  "/",
  authenticateToken,
  authorize("admin"),
  PaymentController.getAllPayments
);
router.get(
  "/revenues-by-year",
  authenticateToken,
  authorize("admin"),
  PaymentController.getRevenuesByYear
);
router.get(
  "/total-revenues",
  authenticateToken,
  authorize("admin"),
  PaymentController.getTotalRevenues
);
router.get(
  "/top-instructors",
  authenticateToken,
  authorize("admin"),
  PaymentController.getTopInstructors
);
router.get(
  "/top-courses",
  authenticateToken,
  authorize("admin"),
  PaymentController.getTopCourses
);

// Thanh toan
router.post(
  "/",
  authenticateToken,
  PaymentValidation.createPayment,
  PaymentController.createPayment
);
router.put("/:id/cancel", authenticateToken, PaymentController.cancelPayment);
router.post("/momo-callback", PaymentController.processMomoCallback);
router.post("/zalopay-callback", PaymentController.processZalopayCallback);

export default router;
