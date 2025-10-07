import User from "../models/user.model.js";
import AuthService from "./auth.service.js";
import { StatusCodes } from "http-status-codes";
import CustomError from "../exception/CustomError.js";
import { Op, QueryTypes } from "sequelize";
import { sequelize } from "../config/db.js";
import { auth } from "../config/firebase.js";

class UserService {
  // [GET] /me
  async getMyInfo(id) {
    try {
      const user = await User.findByPk(id);

      if (!user) {
        throw new CustomError(
          "Không tìm thấy người dùng",
          StatusCodes.NOT_FOUND
        );
      }

      if (user.status === "blocked")
        throw new CustomError(
          "Tài khoản bị khóa . Vui lòng liên hệ Admin",
          StatusCodes.FORBIDDEN
        );

      return { data: user };
    } catch (error) {
      throw error;
    }
  }

  // [GET] /
  async getAllUsers(query) {
    try {
      const { keyword, status, role } = query;
      const limit = Number(query.limit) || 6;
      const page = Number(query.page) || 1;
      const offset = (page - 1) * limit;
      const whereConditions = {};
      if (keyword)
        whereConditions[Op.or] = [
          {
            name: {
              [Op.like]: `%${keyword}%`,
            },
            email: {
              [Op.like]: `%${keyword}%`,
            },
          },
        ];
      if (status && status !== "all") whereConditions.status = status;
      if (role && role !== "all") whereConditions.role = role;
      const result = await User.findAndCountAll({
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

  // [GET] /registrations-by-year
  async getRegistrationsByYear(year) {
    try {
      let whereConditions = "1=1";
      const replacements = { year };

      if (year) {
        whereConditions += " AND year(u.created_at) = :year";
      }

      const result = await sequelize.query(
        `
      SELECT month(u.created_at) as month, count(u.id) as total_registrations
      FROM users u
      WHERE ${whereConditions}
      GROUP BY month(u.created_at)
      ORDER BY month;
      `,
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

  // [GET] /user-rate
  async getUserRate() {
    try {
      const result = await sequelize.query(
        `
        select u.role , count(u.id) as total_users from users u
        group by u.role
        order by u.role;
        `,
        {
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

  // Dem so luong nguoi dung
  async getTotalUsers() {
    try {
      const totalUsers = await User.count();
      return totalUsers;
    } catch (error) {
      throw error;
    }
  }

  // [PUT] /
  async updateUser(id, data) {
    try {
      const user = await User.findByPk(id);
      if (!user) {
        throw new CustomError(
          "Không tìm thấy người dùng",
          StatusCodes.NOT_FOUND
        );
      }

      await user.update(data);
    } catch (error) {
      throw error;
    }
  }

  // [PUT] /role
  async updateUserRole(id, role) {
    const t = await sequelize.transaction();
    try {
      const user = await User.findByPk(id, { transaction: t });
      if (!user)
        throw new CustomError(
          "Không tìm thấy người dùng",
          StatusCodes.NOT_FOUND
        );

      await user.update({ role }, { transaction: t });

      await t.commit();

      // Gọi Firestore sau khi commit
      await AuthService.setUserRoleToFirestore(id, role);
    } catch (error) {
      await t.rollback();
      throw error;
    }
  }

  // [PUT] /status
  async updateUserStatus(id, status) {
    const t = await sequelize.transaction();
    try {
      const user = await User.findByPk(id, { transaction: t });
      if (!user) {
        throw new CustomError(
          "Không tìm thấy người dùng",
          StatusCodes.NOT_FOUND
        );
      }

      const isActive = status === "active" ? true : false;

      await user.update({ status }, { transaction: t });
      await t.commit();

      // Gọi Firebase sau khi commit thành công
      await auth.updateUser(id, { disabled: !isActive });
      if (!isActive) {
        // Nếu tài khoản bị khóa, thu hồi tất cả token
        await auth.revokeRefreshTokens(id);
      }
    } catch (error) {
      await t.rollback();
      throw error;
    }
  }
}

export default new UserService();
