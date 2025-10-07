import Joi from "joi";
import { StatusCodes } from "http-status-codes";
import CustomError from "../exception/CustomError.js";

class WithDrawRequestValidation {
  async createWithdrawRequest(req, res, next) {
    const correctCondition = Joi.object({
      amount: Joi.number().min(100000).max(500000).required().messages({
        "any.required": "Số tiền là bắt buộc",
        "number.base": "Số tiền phải là một số",
        "number.min": "Số tiền phải lớn hơn hoặc bằng 100.000",
        "number.max": "Số tiền phải nhỏ hơn hoặc bằng 500.000",
      }),
      bank_name: Joi.string().min(5).max(90).required().messages({
        "string.min": "Tên ngân hàng phải có ít nhất 5 ký tự",
        "string.max": "Tên ngân hàng không được vượt quá 90 ký tự",
        "any.required": "Tên ngân hàng là bắt buộc",
      }),
      account_number: Joi.string()
        .regex(/^\d+$/)
        .min(8)
        .max(15)
        .required()
        .messages({
          "string.min": "Số tài khoản ngân hàng phải có ít nhất 8 ký tự",
          "string.max": "Số tài khoản ngân hàng không được vượt quá 15 ký tự",
          "any.required": "Số tài khoản là bắt buộc",
          "string.pattern.base": "Số tài khoản ngân hàng chỉ được chứa số",
        }),
      account_holder_name: Joi.string().min(5).max(90).required().messages({
        "any.required": "Tên tài khoản là bắt buộc",
        "string.min": "Tên tài khoản phải có ít nhất 5 ký tự",
        "string.max": "Tên tài khoản không được vượt quá 90 ký tự",
      }),

      note: Joi.string().max(1000).allow(null, "").messages({
        "string.max": "Ghi chú không được vượt quá 1000 ký tự",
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

export default new WithDrawRequestValidation();
