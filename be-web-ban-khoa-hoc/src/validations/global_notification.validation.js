import Joi from "joi";
import { StatusCodes } from "http-status-codes";
import CustomError from "../exception/CustomError.js";

const Roles = ["all", "student", "instructor", "admin"];

class GlobalNotificationValidation {
  async createGlobalNotification(req, res, next) {
    const correctCondition = Joi.object({
      title: Joi.string().min(3).max(255).required().messages({
        "any.required": "Tiêu đề là bắt buộc",
        "string.required": "Tiêu đề là bắt buộc",
        "string.min": "Tiêu đề phải có ít nhất 3 ký tự",
        "string.max": "Tiêu đề không được vượt quá 255 ký tự",
      }),
      content: Joi.string().min(1).required().messages({
        "any.required": "Nội dung là bắt buộc",
        "string.required": "Nội dung là bắt buộc",
        "string.min": "Nội dung phải có ít nhất 1 ký tự",
      }),
      target_role: Joi.string()
        .valid(...Roles)
        .optional(),
      is_important: Joi.boolean().optional(),
    });
    try {
      await correctCondition.validateAsync(req.body, { abortEarly: true });
      next();
    } catch (error) {
      next(new CustomError(error.message, StatusCodes.BAD_REQUEST));
    }
  }

  async updateGlobalNotification(req, res, next) {
    const correctCondition = Joi.object({
      title: Joi.string().min(3).max(255).optional().messages({
        "any.required": "Tiêu đề là bắt buộc",
        "string.required": "Tiêu đề là bắt buộc",
        "string.min": "Tiêu đề phải có ít nhất 3 ký tự",
        "string.max": "Tiêu đề không được vượt quá 255 ký tự",
      }),
      message: Joi.string().min(1).optional().messages({
        "any.required": "Nội dung là bắt buộc",
        "string.required": "Nội dung là bắt buộc",
        "string.min": "Nội dung phải có ít nhất 1 ký tự",
      }),
      target_role: Joi.string()
        .valid(...Roles)
        .optional(),
      is_important: Joi.boolean().optional(),
    });
    try {
      await correctCondition.validateAsync(req.body, { abortEarly: true });
      next();
    } catch (error) {
      next(new CustomError(error.message, StatusCodes.BAD_REQUEST));
    }
  }
}

export default new GlobalNotificationValidation();
