import Joi from "joi";
import { StatusCodes } from "http-status-codes";
import CustomError from "../exception/CustomError.js";

class DiscountCodeValidation {
  async createDiscountCode(req, res, next) {
    const correctCondition = Joi.object({
      code: Joi.string().min(3).max(50).required().messages({
        "any.required": "Code là bắt buộc",
        "string.min": "Code phải có ít nhất 3 ký tự",
        "string.max": "Code phải dưới 50 ký tự",
      }),
      value: Joi.number().min(5000).required().messages({
        "any.required": "Giá trị giảm giá là bắt buộc",
        "number.min": "Giá trị giảm giá phải lớn hơn hoặc bằng 5000",
      }),
      is_active: Joi.boolean().optional().messages({
        "boolean.base": "Giá trị phải là một giá trị boolean",
      }),
      max_usage: Joi.number().positive().optional().messages({
        "number.base": "Số lần sử dụng phải là số",
        "number.min": "Số lần sử dụng phải lớn hơn 0",
      }),
      expired_at: Joi.date().greater("now").optional().messages({
        "date.base": "Ngày hết hạn phải là một ngày",
        "date.greater": "Ngày hết hạn phải sau thời điểm hiện tại",
      }),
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

  async updateDiscountCode(req, res, next) {
    const correctCondition = Joi.object({
      code: Joi.string().min(3).max(50).optional().messages({
        "string.min": "Code phải có ít nhất 3 ký tự",
        "string.max": "Code phải dưới 50 ký tự",
      }),
      value: Joi.number().min(5000).optional().messages({
        "number.min": "Giá trị giảm giá phải lớn hơn hoặc bằng 5000",
      }),
      is_active: Joi.boolean().optional(),
      max_usage: Joi.number().positive().allow(null).optional().messages({
        "number.base": "Số lần sử dụng phải là số",
        "number.min": "Số lần sử dụng phải lớn hơn 0",
      }),
      expired_at: Joi.date().greater("now").optional().messages({
        "date.base": "Ngày hết hạn phải là một ngày",
        "date.greater": "Ngày hết hạn phải sau thời điểm hiện tại",
      }),
      course_id: Joi.number().optional().messages({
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

export default new DiscountCodeValidation();
