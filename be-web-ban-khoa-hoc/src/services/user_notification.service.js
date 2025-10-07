import UserNotification from "../models/user_notification.model.js";
import Course from "../models/course.model.js";

class UserNotificationService {
  // [GET] /me
  async getMyNotifications(user_id, query) {
    try {
      const limit = Number(query.limit) || 5;
      const page = Number(query.page) || 1;
      const offset = (page - 1) * limit;
      const notis = await UserNotification.findAndCountAll({
        where: {
          user_id,
        },
        attributes: { exclude: ["user_id"] },
        order: [
          ["is_read", "ASC"],
          ["is_important", "DESC"],
          ["created_at", "DESC"],
        ],
        include: [
          {
            model: Course,
            attributes: ["title", "slug", "thumbnail"],
          },
        ],
        limit,
        offset,
      });

      const totalPages = Math.ceil(notis.count / limit);
      const hasMore = page < totalPages;

      return { data: notis.rows, nextPage: hasMore ? page + 1 : null, hasMore };
    } catch (error) {
      throw error;
    }
  }

  // [GET] /me/pagination
  async getMyNotificationsPagination(user_id, query) {
    try {
      const { level } = query;
      const limit = Number(query.limit) || 5;
      const page = Number(query.page) || 1;
      const offset = (page - 1) * limit;
      const whereConditions = { user_id };
      if (level && level === "important") whereConditions.is_important = true;

      const notis = await UserNotification.findAndCountAll({
        where: whereConditions,
        attributes: { exclude: ["user_id"] },
        order: [
          ["is_read", "ASC"],
          ["is_important", "DESC"],
          ["created_at", "DESC"],
        ],
        include: [
          {
            model: Course,
            attributes: ["title", "slug", "thumbnail"],
          },
        ],
        limit,
        offset,
      });

      const totalPages = Math.ceil(notis.count / limit);

      return { data: notis.rows, total: notis.count, totalPages };
    } catch (error) {
      throw error;
    }
  }

  async createUserNotification(data) {
    try {
      await UserNotification.create(data);
    } catch (error) {
      throw error;
    }
  }

  // [PUT] /read
  async markAsRead(user_id, notiIds) {
    try {
      const notis = await UserNotification.findAll({
        where: { id: notiIds, is_read: false, user_id },
      });
      for (const noti of notis) {
        noti.is_read = true;
        await noti.save();
      }
    } catch (error) {
      throw error;
    }
  }
}

export default new UserNotificationService();
