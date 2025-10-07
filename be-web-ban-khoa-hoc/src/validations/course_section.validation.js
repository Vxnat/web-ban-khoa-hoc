import Joi from "joi";
import { StatusCodes } from "http-status-codes";
import CustomError from "../exception/CustomError.js";

class CourseSectionValidation {
  async createCourseSection(req, res, next) {
    const correctCondition = Joi.object({
      title: Joi.string().min(3).max(255).required().empty("").messages({
        "string.min": "Tiêu đề phải có ít nhất 3 ký tự",
        "string.max": "Tiêu đề không được vượt quá 255 ký tự",
        "string.required": "Tiêu đề là bắt buộc",
        "any.required": "Tiêu đề là bắt buộc",
      }),
      course_id: Joi.number().required().messages({
        "any.required": "Mã khóa học là bắt buộc",
        "number.required": "Mã khóa học phải là số",
      }),
    });

    try {
      await correctCondition.validateAsync(req.body, { abortEarly: true });
      next();
    } catch (error) {
      next(new CustomError(error.message, StatusCodes.BAD_REQUEST));
    }
  }

  async updateCourseSection(req, res, next) {
    const correctCondition = Joi.object({
      title: Joi.string().min(3).max(255).optional().messages({
        "string.min": "Tiêu đề phải có ít nhất 3 ký tự",
        "string.max": "Tiêu đề không được vượt quá 255 ký tự",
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

export default new CourseSectionValidation();
