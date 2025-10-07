import CourseComment from "../models/course_comment.model.js";
import User from "../models/user.model.js";
import { StatusCodes } from "http-status-codes";
import CustomError from "../exception/CustomError.js";
import { Sequelize } from "sequelize";

class CourseCommentService {
  async _fetchComments(
    courseId,
    parentId,
    { paginate = false, page = 1, limit = 2 } = {}
  ) {
    const queryOptions = {
      where: { course_id: courseId, parent_id: parentId },
      attributes: [
        "id",
        "course_id",
        "parent_id",
        "content",
        "created_at",
        "updated_at",
        [
          Sequelize.literal(
            `(SELECT COUNT(*) FROM course_comments WHERE parent_id = course_comment.id)`
          ),
          "reply_count",
        ],
      ],
      include: [
        {
          model: User,
          as: "user",
          attributes: ["id", "name", "avatar_url"],
        },
      ],
      order: [["created_at", "DESC"]],
    };

    if (paginate) {
      queryOptions.limit = Number(limit);
      queryOptions.offset = (Number(page) - 1) * Number(limit);
    }

    const comments = await CourseComment.findAndCountAll(queryOptions);

    return paginate
      ? {
          data: comments.rows,
          total: comments.count,
          totalPages: paginate ? Math.ceil(comments.count / limit) : 1,
        }
      : {
          data: comments.rows,
        };
  }

  // [GET] /:courseId/parent Lấy comment cha (có phân trang)
  async getParentComments(courseId, { page = 1, limit = 2 } = {}) {
    return this._fetchComments(courseId, null, { paginate: true, page, limit });
  }

  // [GET] /child Lấy comment con (không phân trang)
  async getChildComments(courseId, parentId) {
    return this._fetchComments(courseId, parentId, { paginate: false });
  }

  // [POST] /
  async createComment(user_id, data) {
    try {
      await CourseComment.create({
        user_id,
        ...data,
      });
    } catch (error) {
      throw error;
    }
  }

  // [PUT] /:id
  async updateComment(id, data) {
    try {
      const c = await CourseComment.findByPk(id);
      if (!c) {
        throw new CustomError(
          "Không tìm thấy bình luận",
          StatusCodes.NOT_FOUND
        );
      }
      await c.update(data);
    } catch (error) {
      throw error;
    }
  }

  // [DELETE] /:id
  async deleteComment(id) {
    try {
      const c = await CourseComment.findByPk(id);
      if (!c) {
        throw new CustomError(
          "Không tìm thấy bình luận",
          StatusCodes.NOT_FOUND
        );
      }
      await c.destroy();
    } catch (error) {
      throw error;
    }
  }
}

export default new CourseCommentService();
