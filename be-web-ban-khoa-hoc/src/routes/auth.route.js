import express from "express";
import AuthController from "../controllers/auth.controller.js";
import UserValidation from "../validations/user.validation.js";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

router.post("/third-party", verifyToken, AuthController.loginWithThirdParty);
router.post("/register", UserValidation.createUser, AuthController.register);

export default router;
