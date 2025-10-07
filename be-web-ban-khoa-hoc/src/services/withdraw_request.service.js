import WithdrawRequest from "../models/withdraw_request.model.js";
import { StatusCodes } from "http-status-codes";
import CustomError from "../exception/CustomError.js";
import { sequelize } from "../config/db.js";

class WithdrawRequestService {
  // [GET] /me
  async getMyWithdrawRequests(userId) {
    try {
      const result = await WithdrawRequest.findAll({
        where: {
          instructor_id: userId,
        },
      });
      return { data: result };
    } catch (error) {
      throw error;
    }
  }

  // [POST] /
  async createWithdrawRequest(userId, data) {
    try {
      await WithdrawRequest.create({ ...data, instructor_id: userId });
    } catch (error) {
      throw error;
    }
  }

  // [DELETE] /:id
  async deleteWithdrawRequest(id) {
    try {
      await WithdrawRequest.destroy({ where: { id } });
    } catch (error) {
      throw error;
    }
  }
}

export default new WithdrawRequestService();
