import DiscountCode from "../models/discount_code.model.js";
import CourseService from "./course.service.js";
import { StatusCodes } from "http-status-codes";
import CustomError from "../exception/CustomError.js";
import { sequelize } from "../config/db.js";
import { QueryTypes } from "sequelize";

class DiscountCodeService {
  // [GET] /apply
  async applyDiscountCode(user_id, code, courseId) {
    const discountCode = await DiscountCode.findOne({
      where: { code, course_id: courseId },
      attributes: ["id", "value", "is_active", "expired_at"],
    });
    if (!discountCode) {
      throw new CustomError(
        "Không tìm thấy mã giảm giá",
        StatusCodes.NOT_FOUND
      );
    }

    if (!discountCode.is_active || discountCode.expired_at > new Date())
      throw new CustomError(
        "Mã giảm giá không khả dụng",
        StatusCodes.BAD_REQUEST
      );

    if (discountCode.max_usage) {
      const countResult = await sequelize.query(
        `SELECT COUNT(*) AS count FROM discount_code_usages WHERE discount_code_id = :discountCodeId`,
        {
          replacements: { discountCodeId: discountCode.id },
          type: QueryTypes.SELECT,
        }
      );

      // Hết lượt dùng
      if (countResult[0].count == discountCode.max_usage)
        throw new CustomError(
          "Mã giảm giá đã hết lượt dùng",
          StatusCodes.BAD_REQUEST
        );
    }

    const usageResult = await sequelize.query(
      `SELECT COUNT(*) AS count FROM discount_code_usages WHERE discount_code_id = :discountCodeId AND user_id = :user_id`,
      {
        replacements: { discountCodeId: discountCode.id, user_id },
        type: QueryTypes.SELECT,
      }
    );

    // Đã sử dụng mã giảm giá
    if (usageResult[0].count > 0)
      throw new CustomError(
        "Mã giảm giá đã được sử dụng",
        StatusCodes.BAD_REQUEST
      );

    return { data: discountCode };
  }

  // [GET] /me
  async getMyDiscountCodes(user_id, query) {
    try {
      const { keyword, courseId } = query;

      const c = await CourseService.getCourseById(courseId);

      if (c.data.toJSON().instructor_id != user_id)
        throw new CustomError(
          "Bạn không có quyền truy cập",
          StatusCodes.FORBIDDEN
        );

      const limit = Number(query.limit) || 6;
      const page = Number(query.page) || 1;
      const offset = (page - 1) * limit;
      const whereConditions = { course_id: courseId };
      if (keyword) {
        whereConditions.code = keyword;
      }
      const result = await DiscountCode.findAndCountAll({
        attributes: { exclude: ["updated_at"] },
        where: whereConditions,
        limit,
        offset,
      });
      const totalPages = Math.ceil(result.count / limit);
      return { data: result.rows, total: result.count, totalPages };
    } catch (error) {
      throw error;
    }
  }

  // [POST] /
  async createDiscountCode(user_id, data) {
    try {
      const c = await CourseService.getCourseById(data.course_id);
      if (c.data.toJSON().instructor_id != user_id)
        throw new CustomError(
          "Bạn không có quyền truy cập",
          StatusCodes.FORBIDDEN
        );
      await DiscountCode.create(data);
    } catch (error) {
      throw error;
    }
  }

  // [PUT] /:id
  async updateDiscountCode(user_id, id, data) {
    try {
      const dc = await DiscountCode.findOne({
        where: { id },
      });

      if (!dc)
        throw new CustomError(
          "Mã giảm giá không tồn tại",
          StatusCodes.BAD_REQUEST
        );

      await this.isUserOwnDiscountCode(user_id, id);

      await dc.update(data);
    } catch (error) {
      throw error;
    }
  }

  // [DELETE] /:id
  async deleteDiscountCode(user_id, id) {
    try {
      await this.isUserOwnDiscountCode(user_id, id);
      await DiscountCode.destroy({ where: { id } });
    } catch (error) {
      throw error;
    }
  }

  // Kiểm tra xem người dùng có phải chủ sở hữu mã giảm giá ko ?
  async isUserOwnDiscountCode(user_id, id) {
    try {
      const result = await sequelize.query(
        `
        select case when EXISTS (
        select 1 from discount_codes dc 
        join courses c on dc.course_id = c.id
        join users instructor on instructor.id = c.instructor_id
        where instructor.id = :user_id and dc.id = :id
        ) then 1 else 0 end as is_owner;
        `,
        {
          replacements: { user_id, id },
          type: QueryTypes.SELECT,
        }
      );

      if (result[0].is_owner === 0)
        throw new CustomError(
          "Bạn không có quyền truy cập",
          StatusCodes.FORBIDDEN
        );
    } catch (error) {
      throw error;
    }
  }
}

export default new DiscountCodeService();
