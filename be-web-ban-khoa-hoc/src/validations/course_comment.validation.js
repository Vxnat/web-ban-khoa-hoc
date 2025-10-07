import Joi from "joi";
import { StatusCodes } from "http-status-codes";
import CustomError from "../exception/CustomError.js";

class CourseCommentValidation {
  async createComment(req, res, next) {
    const correctCondition = Joi.object({
      course_id: Joi.number().required().messages({
        "any.required": "Mã khóa học là bắt buộc",
      }),
      content: Joi.string().min(1).trim().required().messages({
        "any.required": "Nội dung là bắt buộc",
        "string.min": "Nội dung phải có ít nhất 1 ký tự",
      }),
      parent_id: Joi.number().optional(),
    });

    try {
      await correctCondition.validateAsync(req.body, { abortEarly: true });
      next();
    } catch (error) {
      next(new CustomError(error.message, StatusCodes.BAD_REQUEST));
    }
  }

  async updateComment(req, res, next) {
    const correctCondition = Joi.object({
      content: Joi.string().min(1).trim().required().messages({
        "any.required": "Nội dung là bắt buộc",
        "string.min": "Nội dung phải có ít nhất 1 ký tự",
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

export default new CourseCommentValidation();
