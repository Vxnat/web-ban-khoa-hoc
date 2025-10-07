import Joi from "joi";
import { StatusCodes } from "http-status-codes";
import CustomError from "../exception/CustomError.js";

class CourseLectureValidation {
  async createCourseLecture(req, res, next) {
    const correctCondition = Joi.object({
      title: Joi.string().min(3).max(255).required().messages({
        "string.min": "Tiêu đề phải có ít nhất 3 ký tự",
        "string.max": "Tiêu đề không được vượt quá 255 ký tự",
        "string.required": "Tiêu đề bài giảng là bắt buộc",
        "any.required": "Tiêu đề bài giảng là bắt buộc",
      }),
      section_id: Joi.number().required().messages({
        "any.required": "Mã khóa học là bắt buộc",
        "number.required": "Mã khóa học phải là một số",
      }),
      video_url: Joi.string().uri().required().messages({
        "string.uri": "Video URL phải la một đường dẫn hợp lệ",
      }),
      preview_allowed: Joi.boolean().optional().messages({
        "boolean.base": "Giá trị phải là một giá trị boolean",
      }),
      duration: Joi.number().required().messages({
        "any.required": "Thời gian bài giảng là bắt buộc",
        "number.base": "Thời gian bài giảng phải là một số",
      }),
    });

    try {
      await correctCondition.validateAsync(req.body, { abortEarly: true });
      next();
    } catch (error) {
      next(new CustomError(error.message, StatusCodes.BAD_REQUEST));
    }
  }

  async updateCourseLecture(req, res, next) {
    const correctCondition = Joi.object({
      title: Joi.string().min(3).max(255).optional().messages({
        "string.min": "Tiêu đề phải có ít nhất 3 ký tự",
        "string.max": "Tiêu đề không được vượt quá 255 ký tự",
      }),
      video_url: Joi.string().uri().optional().messages({
        "string.uri": "Video URL phải là một đường dẫn hợp lệ",
      }),
      preview_allowed: Joi.boolean().optional().messages({
        "boolean.base": "Giá trị phải là một giá trị boolean",
      }),
      duration: Joi.number().required().messages({
        "any.required": "Thời gian bài giảng là bắt buộc khi có video",
        "number.base": "Thời gian bài giảng phải là một số",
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

export default new CourseLectureValidation();
