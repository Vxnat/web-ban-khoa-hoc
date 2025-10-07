import BankAccountService from "../services/user_bank_account.service.js";
import { StatusCodes } from "http-status-codes";

class BankAccountController {
  async getMyBankAccounts(req, res, next) {
    try {
      const response = await BankAccountService.getMyBankAccounts(req.user.uid);
      return res.status(StatusCodes.OK).json(response);
    } catch (e) {
      next(e);
    }
  }

  async createBankAccount(req, res, next) {
    try {
      const response = await BankAccountService.createBankAccount(
        req.user.uid,
        req.body
      );
      return res.status(StatusCodes.CREATED).json(response);
    } catch (e) {
      next(e);
    }
  }

  async updateBankAccount(req, res, next) {
    try {
      await BankAccountService.updateBankAccount(
        req.user.uid,
        req.params.id,
        req.body
      );
      return res.status(StatusCodes.OK).send();
    } catch (e) {
      next(e);
    }
  }

  async deleteBankAccount(req, res, next) {
    try {
      await BankAccountService.deleteBankAccount(req.user.uid, req.params.id);
      return res.status(StatusCodes.OK).send();
    } catch (e) {
      next(e);
    }
  }
}

export default new BankAccountController();
