import { QueryTypes } from "sequelize";
import { sequelize } from "../config/db.js";
import InstructorEarning from "../models/instructor_earning.model.js";
import { StatusCodes } from "http-status-codes";

class InstructorEarningService {
  // [GET] /me/total-balance
  async getMyTotalBalance(userId) {
    try {
      const totalEarnings = await sequelize.query(
        `
        SELECT sum(ie.net_amount) as total_earnings FROM instructor_earnings ie
        where ie.instructor_id = :userId;
        `,
        {
          replacements: {
            userId,
          },
          type: QueryTypes.SELECT,
        }
      );

      const totalWithdrawals = await sequelize.query(
        `
        select sum(wr.amount) as total_withdrawals from withdraw_requests wr where wr.instructor_id = :userId
        and wr.status in ("pending","approved")`,
        {
          replacements: {
            userId,
          },
          type: QueryTypes.SELECT,
        }
      );

      return {
        data: {
          total_balances:
            totalEarnings[0].total_earnings -
            totalWithdrawals[0].total_withdrawals,
        },
      };
    } catch (error) {
      throw error;
    }
  }
}

export default new InstructorEarningService();
