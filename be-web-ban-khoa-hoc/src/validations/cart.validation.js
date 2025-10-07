import Joi from "joi";
import { StatusCodes } from "http-status-codes";
import CustomError from "../exception/CustomError.js";

class CartValidation {
  async createCartItem(req, res, next) {
    const correctCondition = Joi.object({
      course_id: Joi.number().required().messages({
        "any.required": "Mã khóa học là bắt buộc",
        "number.base": "Mã khóa học phải là số",
      }),
      discount_code_id: Joi.number().optional().messages({
        "number.base": "Id mã giảm giá phải là số",
      }),
    });
    try {
      await correctCondition.validateAsync(req.body, { abortEarly: true });
      next();
    } catch (error) {
      next(new CustomError(error.message, StatusCodes.BAD_REQUEST));
    }
  }

  async deleteCartItem(req, res, next) {
    const correctCondition = Joi.object({
      course_id: Joi.number().required().messages({
        "any.required": "Mã khóa học là bắt buộc",
        "number.base": "Mã khóa học phải là số",
      }),
    });
    try {
      await correctCondition.validateAsync(req.body, { abortEarly: true });
      next();
    } catch (error) {
      next(new CustomError(error.message, StatusCodes.BAD_REQUEST));
    }
  }
}

export default new CartValidation();
