import Joi from "joi";
import { StatusCodes } from "http-status-codes";
import CustomError from "../exception/CustomError.js";

class BannerValidation {
  async createBanner(req, res, next) {
    const correctCondition = Joi.object({
      title: Joi.string().min(1).max(255).required().messages({
        "string.min": "Tiêu đề phải có ít nhất 1 ký tự",
        "string.max": "Tiêu đề không được vượt quá 255 ký tự",
        "string.required": "Tiêu đề là bắt buộc",
      }),
      image_url: Joi.string().uri().required().messages({
        "string.uri": "URL hình ảnh phải là một đường dẫn hợp lệ",
        "string.required": "URL hình ảnh là bắt buộc",
      }),
      link_url: Joi.string().uri().optional().messages({
        "string.uri": "Link phải là một đường dẫn hợp lệ",
      }),
      is_active: Joi.boolean().optional(),
    });
    try {
      await correctCondition.validateAsync(req.body, { abortEarly: true });
      next();
    } catch (error) {
      next(new CustomError(error.message, StatusCodes.BAD_REQUEST));
    }
  }

  async updateBanner(req, res, next) {
    const correctCondition = Joi.object({
      title: Joi.string().min(1).max(255).optional().messages({
        "string.min": "Tiêu đề phải có ít nhất 1 ký tự",
        "string.max": "Tiêu đề không được vượt quá 255 ký tự",
      }),
      image_url: Joi.string().uri().optional().messages({
        "string.uri": "URL hình ảnh phải là một đường dẫn hợp lệ",
      }),
      link_url: Joi.string().uri().optional().messages({
        "string.uri": "Link phải là một đường dẫn hợp lệ",
      }),
      is_active: Joi.boolean().optional(),
    });
    try {
      await correctCondition.validateAsync(req.body, { abortEarly: true });
      next();
    } catch (error) {
      next(new CustomError(error.message, StatusCodes.BAD_REQUEST));
    }
  }
}

export default new BannerValidation();
