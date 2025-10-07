import Joi from "joi";
import { StatusCodes } from "http-status-codes";
import CustomError from "../exception/CustomError.js";

class PaymentValidation {
  async createPayment(req, res, next) {
    const correctCondition = Joi.object({
      cart_ids: Joi.array().min(1).required().messages({
        "any.required": "Danh sách giỏ hàng là bắt buộc",
        "array.base": "Danh sách giỏ hàng phải là một mảng",
        "array.min": "Danh sách giỏ hàng phải có ít nhất 1 mục",
      }),
      payment_method: Joi.string()
        .valid("momo", "zalopay")
        .required()
        .messages({
          "any.required": "Phương thức thanh toán là bắt buộc",
          "any.valid": "Phương thức thanh toán phải là MoMo hoặc ZaloPay",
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

export default new PaymentValidation();
