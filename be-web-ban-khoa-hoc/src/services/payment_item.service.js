import PaymentItem from "../models/payment_item.model.js";
import DiscountCode from "../models/discount_code.model.js";
import { StatusCodes } from "http-status-codes";
import CustomError from "../exception/CustomError.js";

class PaymentItemService {
  // Lay danh sach payment item theo payment_id -> Có thể dùng lại bằng cách thêm attr
  async getPaymentItemsByPaymentId(payment_id, options = {}) {
    try {
      const paymentItems = await PaymentItem.findAll({
        where: { payment_id },
        include: [DiscountCode],
        transaction: options.transaction,
      });
      return paymentItems;
    } catch (error) {
      throw error;
    }
  }

  // Tao payment item
  async createPaymentItem(data, options = {}) {
    try {
      const paymentItem = await PaymentItem.create(data, {
        transaction: options.transaction,
      });
      return paymentItem;
    } catch (error) {
      throw error;
    }
  }
}

export default new PaymentItemService();
