import Joi from "joi";
import { StatusCodes } from "http-status-codes";
import CustomError from "../exception/CustomError.js";

class BankAccountValidation {
  async createBankAccount(req, res, next) {
    const correctCondition = Joi.object({
      bank_name: Joi.string().min(3).max(90).required().messages({
        "string.min": "Tên ngân hàng phải có ít nhất 3 ký tự",
        "string.max": "Tên ngân hàng không được vượt quá 90 ký tự",
        "any.required": "Tên ngân hàng là bắt buộc",
      }),
      account_holder_name: Joi.string().min(3).max(90).required().messages({
        "string.min": "Tên phải có ít nhất 3 ký tự",
        "string.max": "Tên không được vượt quá 90 ký tự",
        "any.required": "Tên là bắt buộc",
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
      is_default: Joi.boolean().required().messages({
        "any.required": "Trạng thái mặc định là bắt buộc",
        "boolean.base": "Trạng thái mặc định phải là một giá trị boolean",
      }),
    });

    try {
      await correctCondition.validateAsync(req.body, { abortEarly: true });
      next();
    } catch (error) {
      next(new CustomError(error.message, StatusCodes.BAD_REQUEST));
    }
  }

  async updateBankAccount(req, res, next) {
    const correctCondition = Joi.object({
      bank_name: Joi.string().min(3).max(90).optional().messages({
        "string.min": "Tên ngân hàng phải có ít nhất 3 ký tự",
        "string.max": "Tên ngân hàng không được vượt quá 90 ký tự",
      }),
      account_holder_name: Joi.string().min(3).max(90).optional().messages({
        "string.min": "Tên phải có ít nhất 3 ký tự",
        "string.max": "Tên không được vượt quá 90 ký tự",
      }),
      account_number: Joi.string()
        .regex(/^\d+$/)
        .min(8)
        .max(15)
        .optional()
        .messages({
          "string.min": "Số tài khoản ngân hàng phải có ít nhất 8 ký tự",
          "string.max": "Số tài khoản ngân hàng không được vượt quá 15 ký tự",
          "string.pattern.base": "Số tài khoản ngân hàng chỉ được chứa số",
        }),
      is_default: Joi.boolean().optional().messages({
        "boolean.base": "Trạng thái mặc định phải là một giá trị boolean",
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

export default new BankAccountValidation();
