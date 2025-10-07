import Joi from "joi";
import { StatusCodes } from "http-status-codes";
import CustomError from "../exception/CustomError.js";

class RatingValidation {
  async createRating(req, res, next) {
    const correctCondition = Joi.object({
      stars: Joi.number().min(1).max(5).required().messages({
        "any.required": "Điểm đánh giá là bắt buộc",
        "number.base": "Điểm đánh giá phải là số",
        "number.min": "Điểm đánh giá phải lớn hơn hoặc bằng 1",
        "number.max": "Điểm đánh giá phải nhỏ hơn hoặc bằng 5",
      }),
      comment: Joi.string().optional().messages({
        "string.base": "Nội dung bình luận phải là chuỗi",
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

export default new RatingValidation();
