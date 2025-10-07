import DiscountCodeUsage from "../models/discount_code_usage.model.js";
import { StatusCodes } from "http-status-codes";
import CustomError from "../exception/CustomError.js";

class DiscountCodeUsageService {
  // Tao discount code usage
  async createDiscountCodeUsage(user_id, id, options = {}) {
    try {
      const discountCodeUsage = await DiscountCodeUsage.create(
        {
          user_id,
          discount_code_id: id,
        },
        { transaction: options.transaction }
      );
      return discountCodeUsage;
    } catch (error) {
      throw error;
    }
  }
}

export default new DiscountCodeUsageService();
