import Rating from "../models/rating.model.js";
import User from "../models/user.model.js";
import { QueryTypes, Sequelize } from "sequelize";
import { sequelize } from "../config/db.js";

class RatingService {
  // [GET] /course/:id
  async getRatingsByCourseId(courseId, query) {
    try {
      const { sort } = query;
      const limit = Number(query.limit) || 5;
      const page = Number(query.page) || 1;
      const offset = (page - 1) * limit;
      let orderClause = [["stars", "DESC"]];
      if (sort && sort !== "all") {
        if (sort === "asc") orderClause = [["stars", "ASC"]];
      }

      const ratings = await Rating.findAndCountAll({
        where: { course_id: courseId },
        attributes: {
          exclude: ["updated_at", "course_id", "user_id"],
        },
        include: [
          {
            model: User,
            as: "user",
            attributes: ["name", "avatar_url"],
          },
        ],
        order: orderClause,
        limit,
        offset,
      });

      const avgRating = await Rating.findOne({
        attributes: [
          [Sequelize.fn("AVG", Sequelize.col("stars")), "avgRating"],
        ],
        where: { course_id: courseId },
      });

      const starCount = await sequelize.query(
        `SELECT stars as star, COUNT(*) as count FROM ratings WHERE course_id = :courseId GROUP BY stars;`,
        {
          replacements: { courseId },
          type: QueryTypes.SELECT,
        }
      );

      return {
        data: ratings.rows,
        total: ratings.count,
        totalPages: Math.ceil(ratings.count / limit),
        average_rating: avgRating.dataValues.avgRating,
        star_count: starCount,
      };
    } catch (error) {
      throw error;
    }
  }

  // [GET] /course/:id/stats
  async getRatingStatsByCourseId(courseId) {
    try {
      const result = await sequelize.query(
        `SELECT 
        r.stars as rating,
        COUNT(*) AS quantity,
        ROUND(100.0 * COUNT(*) / total.total_count, 1) AS percentage
        FROM ratings r
        JOIN (
          SELECT 
            COUNT(*) AS total_count
          FROM ratings
          WHERE course_id = :courseId
        ) AS total
        WHERE r.course_id = :courseId
        GROUP BY r.stars , total.total_count
        ORDER BY r.stars DESC;`,
        {
          replacements: { courseId },
          type: QueryTypes.SELECT,
        }
      );
      return { data: result };
    } catch (error) {
      throw error;
    }
  }

  // [GET] /course/:id/check-rated
  async checkUserRatedCourse(user_id, course_id) {
    try {
      const rating = await Rating.findOne({
        where: { user_id, course_id },
      });
      return { data: !!rating };
    } catch (error) {
      throw error;
    }
  }

  // [POST] /course/:id/rate
  async createRating(user_id, course_id, data) {
    try {
      await Rating.create({
        user_id,
        course_id,
        ...data,
      });
    } catch (error) {
      throw error;
    }
  }

  // Lay diem trung binh cua tat ca khoa hoc cua mot giao vien
  async getMyTotalAverageRatings(user_id) {
    try {
      const result = await sequelize.query(
        `
        select avg(r.stars) as total_average_ratings from ratings r
        join courses c on c.id = r.course_id
        join users i on i.id = c.instructor_id
        where i.id = :user_id;
        `,
        {
          replacements: { user_id },
          type: QueryTypes.SELECT,
        }
      );

      return result[0].total_average_ratings;
    } catch (error) {
      throw error;
    }
  }
}

export default new RatingService();
