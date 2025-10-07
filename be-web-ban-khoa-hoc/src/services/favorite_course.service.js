import FavoriteCourse from "../models/favorite_course.model.js";
import Course from "../models/course.model.js";
import User from "../models/user.model.js";
import { StatusCodes } from "http-status-codes";
import CustomError from "../exception/CustomError.js";
import { Op, Sequelize } from "sequelize";

class FavoriteCourseService {
  // [GET] /me
  async getMyFavoriteCourses(user_id, query) {
    try {
      const limit = Number(query.limit) || 6;
      const offset = (Number(query.page) - 1) * limit || 0;
      const whereCondition = {};
      if (query.keyword)
        whereCondition.title = { [Op.like]: `%${query.keyword}%` };
      const result = await FavoriteCourse.findAndCountAll({
        attributes: { exclude: ["favorited_at", "user_id", "course_id"] },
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
              [
                Sequelize.literal(`(
                SELECT AVG(r.stars)
                FROM ratings AS r
                WHERE r.course_id = course.id
              )`),
                "average_rating",
              ],
            ],
            include: [
              {
                model: User,
                as: "instructor",
                attributes: ["name"],
              },
            ],
            where: whereCondition,
          },
        ],
        limit,
        offset,
      });

      const courses = result.rows.map((course) => {
        const plain = course.get({ plain: true });
        return {
          ...plain.course,
        };
      });

      return {
        data: courses,
        total: courses.length,
        totalPages: Math.ceil(result.count / limit),
      };
    } catch (error) {
      throw error;
    }
  }

  // [POST] /:courseId
  async createFavoriteCourse(user_id, course_id) {
    try {
      const fc = await FavoriteCourse.findOne({
        where: {
          user_id,
          course_id,
        },
      });

      if (fc)
        throw new CustomError("Khóa học đã tồn tại", StatusCodes.BAD_REQUEST);

      await FavoriteCourse.create({
        user_id,
        course_id,
      });
    } catch (error) {
      throw error;
    }
  }

  // [DELETE] /:courseId
  async deleteFavoriteCourse(user_id, course_id) {
    try {
      const fc = await FavoriteCourse.findOne({
        where: {
          user_id,
          course_id,
        },
      });

      if (!fc)
        throw new CustomError(
          "Khóa học không tồn tại",
          StatusCodes.BAD_REQUEST
        );

      await fc.destroy();
    } catch (error) {
      throw error;
    }
  }
}

export default new FavoriteCourseService();
