import { Op, QueryTypes } from "sequelize";
import { sequelize } from "../config/db.js";
import GlobalNotification from "../models/global_notification.model.js";
import GlobalNotificationRead from "../models/global_notification_read.model.js";
import { StatusCodes } from "http-status-codes";
import CustomError from "../exception/CustomError.js";

class GlobalNotificationService {
  // [GET] /pagination/admin
  async getGlobalNotificationsPaginationByAdmin(query) {
    try {
      const { role, level, keyword, startDate, endDate } = query;
      const limit = Number(query.limit) || 5;
      const page = Number(query.page) || 1;
      const offset = (page - 1) * limit;
      const whereConditions = {};
      let orderClauses = [
        ["is_important", "DESC"],
        ["created_at", "DESC"],
      ];

      if (role && role !== "all") {
        whereConditions.target_role = role;
      }

      if (level && level === "important") {
        whereConditions.is_important = true;
      }

      if (keyword) {
        whereConditions[Op.or] = [
          {
            title: {
              [Op.like]: `%${keyword}%`,
            },
          },
          {
            content: {
              [Op.like]: `%${keyword}%`,
            },
          },
        ];
      }

      if (startDate) {
        whereConditions.created_at = { [Op.gte]: new Date(startDate) };
      }
      if (endDate) {
        whereConditions.created_at = { [Op.lte]: new Date(endDate) };
      }

      const result = await GlobalNotification.findAndCountAll({
        where: whereConditions,
        limit,
        offset,
        order: orderClauses,
      });

      const totalPages = Math.ceil(result.count / limit);

      return { data: result.rows, total: result.count, totalPages };
    } catch (error) {
      throw error;
    }
  }

  // [GET] /
  async getGlobalNotifications(user_id, user_role, query) {
    try {
      const limit = Number(query.limit) || 5;
      const page = Number(query.page) || 1;
      const offset = (page - 1) * limit;

      const sqlQuery = `SELECT gn.* , case when gnr.user_id is not null then true else false end as is_read FROM global_notifications gn
        left join global_notifications_read gnr on gn.id = gnr.notification_id and gnr.user_id = :user_id where gn.target_role = :user_role`;

      const notis = await sequelize.query(
        `${sqlQuery}
        order by is_read , gn.is_important desc , gn.created_at desc
        limit :limit offset :offset;`,
        {
          replacements: {
            limit,
            offset,
            user_id,
            user_role,
          },
          type: QueryTypes.SELECT,
        }
      );

      const totalNotis = await sequelize.query(sqlQuery, {
        replacements: {
          user_id,
          user_role,
        },
        type: QueryTypes.SELECT,
      });

      const totalPages = Math.ceil(totalNotis.length / limit);
      const hasMore = page < totalPages;

      return { data: notis, nextPage: hasMore ? page + 1 : null, hasMore };
    } catch (error) {
      throw error;
    }
  }

  // [GET] /pagination
  async getGlobalNotificationsPagination(user_id, user_role, query) {
    try {
      const { level } = query;
      const limit = Number(query.limit) || 5;
      const page = Number(query.page) || 1;
      const offset = (page - 1) * limit;

      let sqlQuery = `SELECT gn.* , case when gnr.user_id is not null then true else false end as is_read FROM global_notifications gn
        left join global_notifications_read gnr on gn.id = gnr.notification_id and gnr.user_id = :user_id where gn.target_role = :user_role`;

      if (level && level === "important")
        sqlQuery += " and gn.is_important = true";

      const notis = await sequelize.query(
        `${sqlQuery}
        order by is_read , gn.is_important desc , gn.created_at desc
        limit :limit offset :offset;`,
        {
          replacements: {
            limit,
            offset,
            user_id,
            user_role,
          },
          type: QueryTypes.SELECT,
        }
      );

      const totalNotis = await sequelize.query(sqlQuery, {
        replacements: {
          user_id,
          user_role,
        },
        type: QueryTypes.SELECT,
      });

      const totalPages = Math.ceil(totalNotis.length / limit);

      return { data: notis, total: totalNotis.length, totalPages };
    } catch (error) {
      throw error;
    }
  }

  // [POST] /
  async createGlobalNotification(data) {
    try {
      await GlobalNotification.create(data);
    } catch (error) {
      throw error;
    }
  }

  // [PUT] /:id
  async updateGlobalNotification(id, data) {
    try {
      const n = await GlobalNotification.findByPk(id);
      if (!n)
        throw new CustomError(
          "Không tìm thấy thông báo",
          StatusCodes.NOT_FOUND
        );

      await n.update(data);
      return n;
    } catch (error) {
      throw error;
    }
  }

  // [DELETE] /:id
  async deleteGlobalNotification(id) {
    try {
      const n = await GlobalNotification.findByPk(id);
      if (!n)
        throw new CustomError(
          "Không tìm thấy thông báo",
          StatusCodes.NOT_FOUND
        );

      await n.destroy();
    } catch (error) {
      throw error;
    }
  }

  // [PUT] /read
  async markAsRead(user_id, notiIds) {
    try {
      if (notiIds.length == 0) return;

      const unReadNotis = await sequelize.query(
        `
        SELECT gn.id FROM global_notifications gn
        where gn.id in (:notiIds)
        and gn.id not in (SELECT gnr.notification_id from global_notifications_read gnr where gnr.user_id = :user_id);
        `,
        {
          replacements: {
            notiIds,
            user_id,
          },
          type: QueryTypes.SELECT,
        }
      );

      if (unReadNotis.length > 0) {
        for (const noti of unReadNotis) {
          await GlobalNotificationRead.create({
            notification_id: noti.id,
            user_id,
          });
        }
      }
    } catch (error) {
      throw error;
    }
  }
}

export default new GlobalNotificationService();
