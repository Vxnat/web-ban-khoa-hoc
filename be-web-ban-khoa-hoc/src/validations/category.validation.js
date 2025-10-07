import Joi from "joi";
import { StatusCodes } from "http-status-codes";
import CustomError from "../exception/CustomError.js";

class CategoryValidation {
  async createCategory(req, res, next) {
    const correctCondition = Joi.object({
      name: Joi.string().min(3).max(100).required().messages({
        "string.min": "Tên phải có ít nhất 3 ký tự",
        "string.max": "Tên không được vượt quá 100 ký tự",
        "any.required": "Tên là bắt buộc",
      }),
      parent_id: Joi.number().optional().messages({
        "number.base": "Parent ID phải là một số",
      }),
    });

    try {
      await correctCondition.validateAsync(req.body, { abortEarly: true });
      next();
    } catch (error) {
      next(new CustomError(error.message, StatusCodes.BAD_REQUEST));
    }
  }

  async updateCategory(req, res, next) {
    const correctCondition = Joi.object({
      name: Joi.string().min(3).max(100).optional().messages({
        "string.min": "Tên phải có ít nhất 3 ký tự",
        "string.max": "Tên không được vượt quá 100 ký tự",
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

export default new CategoryValidation();
