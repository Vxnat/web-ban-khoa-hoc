import Joi from "joi";
import { StatusCodes } from "http-status-codes";
import CustomError from "../exception/CustomError.js";

class CourseValidation {
  async createCourse(req, res, next) {
    const correctCondition = Joi.object({
      title: Joi.string().min(3).max(250).required().empty("").messages({
        "string.min": "Tiêu đề phải có ít nhất 3 ký tự",
        "string.max": "Tiêu đề không được vượt quá 250 ký tự",
        "string.required": "Tiêu đề là bắt buộc",
        "any.required": "Tiêu đề là bắt buộc",
      }),
      description: Joi.string().min(3).max(250).optional().messages({
        "string.min": "Mô tả phải có ít nhất 3 ký tự",
        "string.max": "Mô tả không được vượt quá 250 ký tự",
      }),
      categories: Joi.array().optional().min(1).messages({
        "array.min": "Danh mục phải có ít nhất 1 cái",
      }),
      thumbnail: Joi.string().uri().optional().allow(null).messages({
        "string.uri": "URL hình ảnh phải là một đường dẫn hợp lệ",
      }),
      benefits: Joi.array().optional(),
      introduction: Joi.string().min(3).optional().allow(null).messages({
        "string.min": "Lời giới thiệu phải có ít nhất 3 ký tự",
      }),
      original_price: Joi.number().min(10000).required().messages({
        "any.required": "Giá khóa học là bắt buộc",
        "number.required": "Giá khóa học là phải là số",
        "number.min": "Giá khóa học phải lớn hơn hoặc bằng 10000",
      }),
      discounted_price: Joi.number().min(5000).optional().allow(null).messages({
        "number.min": "Giá khuyến mãi phải lớn hơn hoặc bằng 5000",
      }),
    });

    try {
      await correctCondition.validateAsync(req.body, { abortEarly: true });
      next();
    } catch (error) {
      next(new CustomError(error.message, StatusCodes.BAD_REQUEST));
    }
  }

  async updateCourse(req, res, next) {
    const correctCondition = Joi.object({
      title: Joi.string().min(3).max(250).optional().messages({
        "string.required": "Tiêu đề là bắt buộc",
        "string.min": "Tiêu đề phải có ít nhất 3 ký tự",
        "string.max": "Tiêu đề không được vượt quá 250 ký tự",
      }),
      description: Joi.string().min(3).max(250).optional().messages({
        "string.min": "Mô tả phải có ít nhất 3 ký tự",
        "string.max": "Mô tả không được vượt quá 250 ký tự",
      }),
      categories: Joi.array().optional().min(1).messages({
        "array.min": "Danh mục phải có ít nhất 1 cái",
      }),
      thumbnail: Joi.string().uri().optional().allow(null).messages({
        "string.uri": "URL hình ảnh phải là một đường dẫn hợp lệ",
      }),
      benefits: Joi.array().optional(),
      introduction: Joi.string().min(3).optional().allow(null).messages({
        "string.min": "Lời giới thiệu phải có ít nhất 3 ký tự",
      }),
      original_price: Joi.number().min(10000).optional().messages({
        "number.required": "Giá khóa học là phải là số",
        "number.min": "Giá khóa học phải lớn hơn hoặc bằng 10000",
      }),
      discounted_price: Joi.number().min(5000).optional().allow(null).messages({
        "number.required": "Giá khuyến mãi là phải là số",
        "number.min": "Giá khuyến mãi phải lớn hơn hoặc bằng 5000",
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

export default new CourseValidation();
