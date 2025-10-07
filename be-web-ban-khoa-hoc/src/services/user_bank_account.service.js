import BankAccount from "../models/user_bank_account.model.js";
import { StatusCodes } from "http-status-codes";
import CustomError from "../exception/CustomError.js";

class BankAccountService {
  // [POST] /
  async createBankAccount(user_id, data) {
    try {
      if (data.is_default) {
        await BankAccount.update({ is_default: false }, { where: { user_id } });
      }
      await BankAccount.create({ ...data, user_id });
    } catch (error) {
      throw error;
    }
  }

  // [PUT] /:id
  async updateBankAccount(user_id, id, data) {
    try {
      const b = await BankAccount.findOne({ where: { id, user_id } });
      if (!b) {
        throw new CustomError(
          "Không tìm thấy phương thức nhận tiền",
          StatusCodes.NOT_FOUND
        );
      }
      if (data.is_default)
        await BankAccount.update({ is_default: false }, { where: { user_id } });
      else {
        if (b.is_default) {
          const newB = await BankAccount.findOne({
            where: { user_id, is_default: false },
            order: [["id", "ASC"]],
            limit: 1,
          });
          if (newB) await newB.update({ is_default: true });
        }
      }

      await b.update(data);
    } catch (error) {
      throw error;
    }
  }

  // [DELETE] /:id
  async deleteBankAccount(user_id, id) {
    try {
      const b = await BankAccount.findOne({ where: { id, user_id } });
      if (!b) {
        throw new CustomError(
          "Không tìm thấy phương thức nhận tiền",
          StatusCodes.NOT_FOUND
        );
      }

      if (b.is_default) {
        const newB = await BankAccount.findOne({
          where: { user_id, is_default: false },
          order: [["id", "ASC"]],
          limit: 1,
        });
        if (newB) await newB.update({ is_default: true });
      }

      await b.destroy();
    } catch (error) {
      throw error;
    }
  }

  // [GET] /me
  async getMyBankAccounts(user_id) {
    try {
      const result = await BankAccount.findAll({
        where: { user_id },
        order: [["id", "ASC"]],
      });
      return {
        data: result,
      };
    } catch (error) {
      throw error;
    }
  }
}

export default new BankAccountService();
