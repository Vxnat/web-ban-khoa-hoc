import express from "express";
import BankAccountController from "../controllers/user_bank_account.controller.js";
import BankAccountValidation from "../validations/bank_account.validation.js";
import { authenticateToken, authorize } from "../middleware/auth.js";

const router = express.Router();

router.get(
  "/me",
  authenticateToken,
  authorize("instructor"),
  BankAccountController.getMyBankAccounts
);
router.post(
  "/",
  authenticateToken,
  authorize("instructor"),
  BankAccountValidation.createBankAccount,
  BankAccountController.createBankAccount
);
router.put(
  "/:id",
  authenticateToken,
  authorize("instructor"),
  BankAccountValidation.updateBankAccount,
  BankAccountController.updateBankAccount
);
router.delete(
  "/:id",
  authenticateToken,
  authorize("instructor"),
  BankAccountController.deleteBankAccount
);

export default router;
