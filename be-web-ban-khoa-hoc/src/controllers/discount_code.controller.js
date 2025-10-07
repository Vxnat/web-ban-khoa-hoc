import DiscountCodeService from "../services/discount_code.service.js";
import { StatusCodes } from "http-status-codes";
import CustomError from "../exception/CustomError.js";

class DiscountCodeController {
  async applyDiscountCode(req, res, next) {
    try {
      const { code, courseId } = req.query;
      const response = await DiscountCodeService.applyDiscountCode(
        req.user.uid,
        code,
        courseId
      );
      return res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }

  async getMyDiscountCodes(req, res, next) {
    try {
      const response = await DiscountCodeService.getMyDiscountCodes(
        req.user.uid,
        req.query
      );
      return res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }

  async createDiscountCode(req, res, next) {
    try {
      const response = await DiscountCodeService.createDiscountCode(
        req.user.uid,
        req.body
      );
      return res.status(StatusCodes.CREATED).json(response);
    } catch (error) {
      next(error);
    }
  }

  async updateDiscountCode(req, res, next) {
    try {
      await DiscountCodeService.updateDiscountCode(
        req.user.uid,
        req.params.id,
        req.body
      );
      return res.status(StatusCodes.OK).send();
    } catch (error) {
      next(error);
    }
  }

  async deleteDiscountCode(req, res, next) {
    try {
      await DiscountCodeService.deleteDiscountCode(req.user.uid, req.params.id);
      return res.status(StatusCodes.OK).send();
    } catch (error) {
      next(error);
    }
  }
}

export default new DiscountCodeController();
