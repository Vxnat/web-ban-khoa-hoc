import AuthService from "../services/auth.service.js";
import { StatusCodes } from "http-status-codes";

class AuthController {
  async register(req, res, next) {
    try {
      await AuthService.register(req.body);
      return res.status(StatusCodes.CREATED).send();
    } catch (error) {
      next(error);
    }
  }

  async loginWithThirdParty(req, res, next) {
    try {
      await AuthService.loginWithThirdParty(req.user);
      return res.status(StatusCodes.OK).send();
    } catch (error) {
      next(error);
    }
  }
}

export default new AuthController();
