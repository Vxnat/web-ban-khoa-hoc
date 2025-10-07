import Joi from "joi";
import { StatusCodes } from "http-status-codes";
import CustomError from "../exception/CustomError.js";

class UserValidation {
  async createUser(req, res, next) {
    const correctCondition = Joi.object({
      email: Joi.string().email().required().messages({
        "string.email": "Email không hợp lệ",
        "any.required": "Email là bắt buộc",
      }),
      password: Joi.string().min(6).required().messages({
        "string.min": "Mật khẩu phải có ít nhất 6 ký tự",
        "any.required": "Mật khẩu là bắt buộc",
      }),
    });

    try {
      await correctCondition.validateAsync(req.body, { abortEarly: true });
      next();
    } catch (error) {
      next(new CustomError(error.message, StatusCodes.BAD_REQUEST));
    }
  }

  async updateUser(req, res, next) {
    const correctCondition = Joi.object({
      name: Joi.string().min(3).optional().messages({
        "string.min": "Tên phải có ít nhất 3 ký tự",
      }),
      avatar_url: Joi.string().uri().optional().messages({
        "string.uri": "Avatar URL phải là một đường dẫn hợp lệ",
      }),
      bio: Joi.string().min(3).optional().messages({
        "string.min": "Bio phải có ít nhất 3 ký tự",
      }),
      intro_video_url: Joi.string().uri().optional().messages({
        "string.uri": "URL video giới thiệu phải là một đường dẫn hợp lệ",
      }),
      dob: Joi.date().optional().messages({
        "date.base": "Ngày sinh phải là một ngày hợp lệ",
      }),
      gender: Joi.string().optional().messages({
        "string.base": "Giới tính phải là một chuỗi ký tự",
      }),
    });

    try {
      await correctCondition.validateAsync(req.body, { abortEarly: false });
      next();
    } catch (error) {
      next(new CustomError(error.message, StatusCodes.BAD_REQUEST));
    }
  }
}

export default new UserValidation();
