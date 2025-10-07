import Payment from "../models/payment.model.js";
import PaymentItem from "../models/payment_item.model.js";
import Course from "../models/course.model.js";
import User from "../models/user.model.js";
import CartService from "./cart.service.js";
import PaymentItemService from "./payment_item.service.js";
import CourseEnrollmentService from "./course_enrollment.service.js";
import DiscountCodeUsageService from "./discount_code_usage.service.js";
import { createPayment as createPaymentMomo } from "./momo.service.js";
import {
  createPayment as createZalopayPayment,
  callback as zaloPayPaymentCallback,
} from "./zalopay_payment.service.js";
import { StatusCodes } from "http-status-codes";
import CustomError from "../exception/CustomError.js";
import { Op, QueryTypes } from "sequelize";
import { sequelize } from "../config/db.js";

class PaymentService {
  // ----------- Thanh toán -----------

  // [POST] /
  async createPayment(user_id, data) {
    const t = await sequelize.transaction();
    try {
      const pp = await Payment.findOne({
        where: {
          user_id,
          status: "pending",
          expired_at: {
            [Op.gt]: new Date(),
          },
        },
        attributes: ["id"],
        transaction: t,
      });

      if (pp)
        throw new CustomError(
          "Bạn đang có đơn chưa thanh toán. Vui lòng thanh toán hoặc đợi hệ thống xử lý.",
          StatusCodes.BAD_REQUEST
        );

      // Lấy các item trong giỏ hàng
      const cartItems = await CartService.getCartItemsByIds(
        user_id,
        data.cart_ids,
        { transaction: t }
      );

      // Xóa các item trong giỏ hàng
      await CartService.clearCart(user_id, data.cart_ids, { transaction: t });

      // Tính tổng tiền
      const finalPrice = cartItems.reduce(
        (total, item) =>
          total + this.getFinalPrice(item.course, item.discount_code),
        0
      );

      // Tạo thanh toán
      const payment = await Payment.create(
        {
          user_id,
          amount: finalPrice,
          payment_method: data.payment_method,
          expired_at: new Date(Date.now() + 15 * 60 * 1000), // 15 phút
        },
        { transaction: t }
      );

      // Tạo orderId
      const orderId = payment.toJSON().id;

      // Tạo từng payment item
      await Promise.all(
        cartItems.map((item) => {
          const price = this.getFinalPrice(item.course, item.discount_code);

          // Tạo payment item
          return PaymentItemService.createPaymentItem(
            {
              payment_id: payment.id,
              course_id: item.course.id,
              amount: price,
              discount_code_id: item.discount_code?.id ?? null,
            },
            { transaction: t }
          );
        })
      );

      // Url thanh toán
      let payment_url = "";

      if (data.payment_method === "momo") {
        const res = await createPaymentMomo(orderId, finalPrice);
        payment_url = res.shortLink;
      } else if (data.payment_method === "zalopay") {
        const res = await createZalopayPayment(orderId, finalPrice);
        payment_url = res.order_url;
      }

      await payment.update({ payment_url }, { transaction: t });

      await t.commit();
      return { payment_url };
    } catch (error) {
      t.rollback();
      throw error;
    }
  }

  // [PUT] /:id/cancel
  async cancelPayment(paymentId) {
    try {
      const p = await Payment.findByPk(paymentId);
      if (!p)
        throw new CustomError("Không tìm thấy đơn hàng", StatusCodes.NOT_FOUND);

      p.status = "cancelled";
      await p.save();
    } catch (error) {
      throw error;
    }
  }

  // [POST] /momo-callback
  async processMomoCallback(data) {
    try {
      const paymentId = data.orderId;
      const isSuccess = data.resultCode === 0;
      await this.processPaymentCallback({
        paymentId,
        transaction_id: data.orderId,
        data,
        isSuccess,
      });
    } catch (error) {
      throw error;
    }
  }

  // [POST] /zalopay-callback
  async processZalopayCallback(data) {
    try {
      const response = await zaloPayPaymentCallback(data);
      const parseData = JSON.parse(response.payment_response_data);
      const paymentId = parseData.app_trans_id.split("_")[1];
      const isSuccess = response.return_code === 1;
      await this.processPaymentCallback({
        paymentId,
        transaction_id: parseData.app_trans_id,
        data: parseData,
        isSuccess,
      });
    } catch (error) {
      throw error;
    }
  }

  // Xử lý sau khi thanh toán thành công
  async processPaymentCallback({ paymentId, transaction_id, data, isSuccess }) {
    const t = await sequelize.transaction();
    try {
      const payment = await Payment.findByPk(paymentId, { transaction: t });
      if (!payment) {
        throw new CustomError(
          "Không tìm thấy thanh toán",
          StatusCodes.NOT_FOUND
        );
      }

      // Lưu response data
      payment.payment_response_data = JSON.stringify(data);
      // Lưu transaction id
      payment.transaction_id = transaction_id;

      // Cập nhật trạng thái payment
      payment.status = isSuccess ? "success" : "failed";
      if (isSuccess) payment.paid_at = new Date();
      await payment.save({ transaction: t });

      // Nếu thanh toán không thành công, không cần xử lý thêm
      if (!isSuccess) {
        await t.commit();
        return;
      }

      // Lấy danh sách payment item
      const paymentItems = await PaymentItemService.getPaymentItemsByPaymentId(
        paymentId,
        { transaction: t }
      );

      // Xử lý nếu người dùng sử dụng mã giảm giá
      await Promise.all(
        paymentItems.map((item) => {
          if (!item.discount_code_id) return null;
          return DiscountCodeUsageService.createDiscountCodeUsage(
            payment.user_id,
            item.discount_code_id,
            { transaction: t }
          );
        })
      );

      // Thêm khóa học cho người dùng sau khi thanh toán xong
      await Promise.all(
        paymentItems.map((item) => {
          return CourseEnrollmentService.createCourseEnrollment(
            {
              user_id: payment.user_id,
              course_id: item.course_id,
            },
            { transaction: t }
          );
        })
      );

      await t.commit();
    } catch (error) {
      t.rollback();
      throw error;
    }
  }

  // ---------------- Lấy dữ liệu ----------------

  // [GET] /me -> Cho students
  async getMyPayments(user_id, query) {
    try {
      const { keyword, status, time } = query;
      const limit = Number(query.limit) || 3;
      const page = Number(query.page) || 1;
      const offset = (page - 1) * limit;

      const whereConditions = { user_id };
      let orderClauses = [["created_at", "DESC"]];
      if (keyword)
        whereConditions.id = {
          [Op.like]: `%${keyword}%`,
        };
      if (status && status !== "all") whereConditions.status = status;
      if (time && time == "oldest") orderClauses = [["created_at", "ASC"]];

      const payments = await Payment.findAndCountAll({
        distinct: true,
        where: whereConditions,
        attributes: {
          exclude: [
            "transaction_id",
            "user_id",
            "payment_response_data",
            "updated_at",
          ],
        },
        include: {
          model: PaymentItem,
          as: "payment_items",
          attributes: ["id", "amount", "discount_code_id"],
          required: true,
          include: {
            model: Course,
            attributes: ["id", "title", "thumbnail", "slug"],
          },
        },
        limit,
        offset,
        order: orderClauses,
      });

      const totalPages = Math.ceil(payments.count / limit);

      return { data: payments.rows, total: payments.count, totalPages };
    } catch (error) {
      throw error;
    }
  }

  // [GET] /me/revenues
  async getMyRevenues(user_id, query) {
    try {
      const { startDate, endDate, status, time, keyword } = query;
      const limit = Number(query.limit) || 5;
      const page = Number(query.page) || 1;
      const offset = (page - 1) * limit;

      let whereConditions = "i.id = :user_id";
      const replacements = { user_id, limit, offset };
      let orderClauses = " p.paid_at DESC";

      if (status && status !== "all") {
        whereConditions += " and p.status = :status";
        replacements.status = status;
      }
      if (keyword) {
        whereConditions += " and s.name like :keyword";
        replacements.keyword = `%${keyword}%`;
      }
      if (time && time == "oldest") orderClauses = " p.paid_at ASC";

      if (startDate) {
        whereConditions += " and p.paid_at >= :startDate";
        replacements.startDate = startDate;
      }
      if (endDate) {
        whereConditions += " and p.paid_at <= :endDate";
        replacements.endDate = endDate;
      }

      const result = await sequelize.query(
        `
        SELECT p.id ,p.transaction_id , s.name as student_name , c.title as course_title , p.status , p.paid_at , sum(pi.amount) as total_revenues from payments p 
        join payment_items pi on pi.payment_id = p.id
        join courses c on c.id = pi.course_id
        join users as s on s.id = p.user_id
        join users as i on i.id = c.instructor_id
        where ${whereConditions}
        GROUP BY p.id, p.transaction_id, s.name, c.title, p.status, p.paid_at
        order by ${orderClauses}
        limit :limit
        offset :offset;`,
        {
          replacements,
          type: QueryTypes.SELECT,
        }
      );

      const totalResult = await sequelize.query(
        `
        SELECT count(p.id) from payments p 
        join payment_items pi on pi.payment_id = p.id
        join courses c on c.id = pi.course_id
        join users as s on s.id = p.user_id
        join users as i on i.id = c.instructor_id
        where ${whereConditions}
        group by p.id;`,
        {
          replacements,
          type: QueryTypes.SELECT,
        }
      );

      const totalPages = Math.ceil(totalResult.length / limit);

      return {
        data: result,
        total: result.length,
        totalPages,
      };
    } catch (error) {
      throw error;
    }
  }

  // [GET] /me/total-revenues
  async getMyTotalRevenues(user_id, query = {}) {
    try {
      const { startDate, endDate } = query;

      let whereConditions = "i.id = :user_id and p.status = 'success'";
      const replacements = { user_id };

      if (startDate) {
        whereConditions += " and p.paid_at >= :startDate";
        replacements.startDate = startDate;
      }
      if (endDate) {
        whereConditions += " and p.paid_at <= :endDate";
        replacements.endDate = endDate;
      }

      const result = await sequelize.query(
        `
        SELECT sum(p.amount) as total_revenues from payments p 
        join payment_items pi on pi.payment_id = p.id
        join courses c on c.id = pi.course_id
        join users as i on i.id = c.instructor_id
        where ${whereConditions};`,
        {
          replacements,
          type: QueryTypes.SELECT,
        }
      );

      return {
        data: {
          total_revenues: result[0].total_revenues,
        },
      };
    } catch (error) {
      throw error;
    }
  }

  // [GET] /me/revenues-by-year
  async getMyRevenuesByYear(user_id, query) {
    try {
      const { year } = query;
      let whereConditions =
        "i.id = :user_id and p.status = 'success' and year(p.paid_at) = :year";
      const result = await sequelize.query(
        `
        select month(p.created_at) as month , sum(p.amount) as total_revenues from payments p
        join payment_items pi on pi.payment_id = p.id
        join courses c on c.id = pi.course_id
        join users i on i.id = c.instructor_id
        where ${whereConditions}
        group by month(p.created_at);
        `,
        {
          replacements: { user_id, year },
          type: QueryTypes.SELECT,
        }
      );

      return {
        data: result,
      };
    } catch (error) {
      throw error;
    }
  }

  // [GET] /me/revenues-by-course
  async getMyRevenuesByCourse(user_id, query) {
    try {
      const { startDate, endDate } = query;

      let whereConditions = "i.id = :user_id and p.status = 'success'";
      const replacements = { user_id };

      if (startDate) {
        whereConditions += " AND paid_at >= :startDate";
        replacements.startDate = startDate;
      }
      if (endDate) {
        whereConditions += " AND paid_at <= :endDate";
        replacements.endDate = endDate;
      }

      const result = await sequelize.query(
        `
      SELECT c.id , c.title , sum(pi.amount) as total_revenues from payments p 
      join payment_items pi on pi.payment_id = p.id
      join courses c on c.id = pi.course_id
      join users as i on i.id = c.instructor_id
      WHERE ${whereConditions}
      GROUP BY c.id
      ORDER BY total_revenues DESC;`,
        {
          replacements,
          type: QueryTypes.SELECT,
        }
      );

      return {
        data: result,
      };
    } catch (error) {
      throw error;
    }
  }

  // ------- Lấy dữ liệu (admin) -------

  // [GET] /
  async getAllPayments(query) {
    try {
      const { startDate, endDate, keyword, status } = query;
      const limit = Number(query.limit) || 5;
      const page = Number(query.page) || 1;
      const offset = (page - 1) * limit;

      const whereConditions = {};

      if (startDate) {
        whereConditions.paid_at = { [Op.gte]: startDate };
      }
      if (endDate) {
        whereConditions.paid_at = { [Op.lte]: endDate };
      }
      if (keyword) {
        whereConditions.id = { [Op.like]: `%${keyword}%` };
      }
      if (status && status !== "all") {
        whereConditions.status = status;
      }

      const result = await Payment.findAndCountAll({
        where: whereConditions,
        include: [
          {
            model: PaymentItem,
            as: "payment_items",
            include: [
              {
                model: Course,
                attributes: ["slug", "title", "thumbnail"],
              },
            ],
          },
          {
            model: User,
            attributes: ["id", "name", "email"],
          },
        ],
        limit,
        offset,
        order: [
          ["created_at", "DESC"],
          ["status", "ASC"],
        ],
      });

      const totalPages = Math.ceil(result.count / limit);

      return {
        data: result.rows,
        total: result.count,
        totalPages,
      };
    } catch (error) {
      throw error;
    }
  }

  // [GET] /revenues-by-year
  async getRevenuesByYear(query) {
    const { year } = query;

    let whereConditions = "p.status = 'success'";

    if (year) {
      whereConditions += " AND year(p.paid_at) = :year";
    }

    const result = await sequelize.query(
      `
      select month(p.paid_at) as month , sum(p.amount) as total_revenues from payments p 
      join payment_items pi on p.id = pi.payment_id
      where ${whereConditions}
      group by month(p.paid_at)
      order by month asc;
      `,
      {
        replacements: { year },
        type: QueryTypes.SELECT,
      }
    );

    return {
      data: result,
    };
  }

  // [GET] /total-revenues
  async getTotalRevenues(query) {
    try {
      const { startDate, endDate } = query;

      let whereConditions = "p.status = 'success'";
      const replacements = {};

      if (startDate) {
        whereConditions += " and p.paid_at >= :startDate";
        replacements.startDate = startDate;
      }
      if (endDate) {
        whereConditions += " and p.paid_at <= :endDate";
        replacements.endDate = endDate;
      }

      const result = await sequelize.query(
        `
        SELECT sum(p.amount) as total_revenues from payments p
        where ${whereConditions};`,
        {
          replacements,
          type: QueryTypes.SELECT,
        }
      );

      return {
        data: {
          total_revenues: result[0].total_revenues,
        },
      };
    } catch (error) {
      throw error;
    }
  }

  // [GET] /top-instructors
  async getTopInstructors(query) {
    try {
      const { startDate, endDate } = query;

      // Lấy danh sách giảng viên có doanh thu cao nhất
      const result = await sequelize.query(
        `
        SELECT i.id, i.name, sum(p.amount) as total_revenues
        FROM payments p
        JOIN payment_items pi ON pi.payment_id = p.id
        JOIN courses c ON c.id = pi.course_id
        JOIN users i ON i.id = c.instructor_id
        WHERE p.status = 'success'
        ${startDate ? "AND p.paid_at >= :startDate" : ""}
        ${endDate ? "AND p.paid_at <= :endDate" : ""}
        GROUP BY i.id
        ORDER BY total_revenues DESC
        LIMIT 10;
        `,
        {
          replacements: { startDate, endDate },
          type: QueryTypes.SELECT,
        }
      );

      return {
        data: result,
      };
    } catch (error) {
      throw error;
    }
  }

  // [GET] /top-courses
  async getTopCourses(query) {
    try {
      const { startDate, endDate } = query;

      // Lấy danh sách khóa học có doanh thu cao nhất
      const result = await sequelize.query(
        `
        SELECT c.id, c.title, sum(p.amount) as total_revenues
        FROM payments p
        JOIN payment_items pi ON pi.payment_id = p.id
        JOIN courses c ON c.id = pi.course_id
        WHERE p.status = 'success'
        ${startDate ? "AND p.paid_at >= :startDate" : ""}
        ${endDate ? "AND p.paid_at <= :endDate" : ""}
        GROUP BY c.id
        ORDER BY total_revenues DESC
        LIMIT 10;
        `,
        {
          replacements: { startDate, endDate },
          type: QueryTypes.SELECT,
        }
      );

      return {
        data: result,
      };
    } catch (error) {
      throw error;
    }
  }

  // ---------------- HELPER ----------------

  // Tính tổng tiền cho đơn hàng
  getFinalPrice(course, discount) {
    let finalPrice = course.discounted_price ?? course.original_price;

    if (discount) {
      finalPrice -= discount.value;
      // Đảm bảo không âm
      finalPrice = Math.max(finalPrice, 0);
    }

    return Number(finalPrice);
  }
}

export default new PaymentService();
