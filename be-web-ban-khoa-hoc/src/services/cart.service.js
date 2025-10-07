import Cart from "../models/cart.model.js";
import Course from "../models/course.model.js";
import DiscountCode from "../models/discount_code.model.js";
import CourseService from "./course.service.js";
import CourseEnrollmentService from "./course_enrollment.service.js";
import { StatusCodes } from "http-status-codes";
import CustomError from "../exception/CustomError.js";
import { sequelize } from "../config/db.js";
import { QueryTypes } from "sequelize";

class CartService {
  // [GET] /me
  async getMyCart(user_id) {
    try {
      const result = await Cart.findAll({
        attributes: { exclude: ["added_at", "user_id", "discount_code_id"] },
        where: {
          user_id,
        },
        include: [
          {
            model: Course,
            attributes: [
              "id",
              "title",
              "slug",
              "thumbnail",
              "original_price",
              "discounted_price",
            ],
          },
          {
            model: DiscountCode,
            attributes: ["value"],
          },
        ],
      });
      return { data: result };
    } catch (error) {
      throw error;
    }
  }

  // Dùng cho payments
  async getCartItemsByIds(user_id, ids, options = {}) {
    try {
      const cartItems = await Cart.findAll({
        attributes: ["id"],
        where: {
          user_id,
          id: ids,
        },
        include: [
          {
            model: Course,
            attributes: ["id", "original_price", "discounted_price"],
          },
          {
            model: DiscountCode,
            attributes: ["id", "value"],
            required: false,
          },
        ],
        transaction: options.transaction, // dùng transaction nếu có
      });

      if (cartItems.length !== ids.length) {
        throw new CustomError(
          "Một số sản phẩm trong giỏ hàng không hợp lệ",
          StatusCodes.BAD_REQUEST
        );
      }

      return cartItems;
    } catch (error) {
      throw error;
    }
  }

  // Xóa cartItem theo ids
  async clearCart(user_id, ids, options = {}) {
    try {
      await Cart.destroy({
        where: {
          user_id,
          id: ids,
        },
        transaction: options.transaction,
      });
    } catch (error) {
      throw error;
    }
  }

  // [POST] /
  async createCartItem(user_id, data) {
    try {
      await CourseService.getCourseById(data.course_id);

      const c = await Cart.findOne({
        where: {
          user_id,
          course_id: data.course_id,
        },
      });

      if (c)
        throw new CustomError(
          "Khóa học đã có trong giỏ hàng",
          StatusCodes.BAD_REQUEST
        );

      const isEnrolledCourse = await CourseEnrollmentService.isUserOwnCourse(
        user_id,
        data.course_id
      );

      if (isEnrolledCourse)
        throw new CustomError("Khóa học đã đăng ký", StatusCodes.BAD_REQUEST);

      const isCartItemInOrder = await sequelize.query(
        `
          SELECT p.id
          FROM payments p 
          join payment_items pi on p.id = pi.payment_id
          where p.user_id = :user_id and pi.course_id = :course_id and p.status in ("pending", "success")
          limit 1;
        `,
        {
          replacements: {
            user_id,
            course_id: data.course_id,
          },
          type: QueryTypes.SELECT,
        }
      );

      if (isCartItemInOrder.length > 0)
        throw new CustomError(
          "Khóa học đang chờ thanh toán",
          StatusCodes.BAD_REQUEST
        );

      await Cart.create({ user_id, ...data });
    } catch (error) {
      throw error;
    }
  }

  // [DELETE] /
  async deleteCartItem(user_id, course_id) {
    try {
      const c = await Cart.findOne({
        where: {
          user_id,
          course_id,
        },
      });

      if (!c)
        throw new CustomError(
          "Khóa học không tồn tại trong giỏ hàng",
          StatusCodes.BAD_REQUEST
        );
      await Cart.destroy({
        where: {
          user_id,
          course_id,
        },
      });
    } catch (error) {
      throw error;
    }
  }
}

export default new CartService();
