import UserService from "../services/user.service.js";
import { StatusCodes } from "http-status-codes";
class UserController {
  async getMyInfo(req, res, next) {
    try {
      const response = await UserService.getMyInfo(req.user.uid);
      return res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }

  async getAllUsers(req, res, next) {
    try {
      const response = await UserService.getAllUsers(req.query);
      return res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }

  async getRegistrationsByYear(req, res, next) {
    try {
      const response = await UserService.getRegistrationsByYear(req.query.year);
      return res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }

  async getUserRate(req, res, next) {
    try {
      const response = await UserService.getUserRate();
      return res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }

  async updateUser(req, res, next) {
    try {
      await UserService.updateUser(req.user.uid, req.body);
      return res.status(StatusCodes.OK).send();
    } catch (error) {
      next(error);
    }
  }

  async updateUserRole(req, res, next) {
    try {
      await UserService.updateUserRole(req.body.id, req.body.role);
      return res.status(StatusCodes.OK).send();
    } catch (error) {
      next(error);
    }
  }

  async updateUserStatus(req, res, next) {
    try {
      await UserService.updateUserStatus(req.body.id, req.body.status);
      return res.status(StatusCodes.OK).send();
    } catch (error) {
      next(error);
    }
  }
}

export default new UserController();
