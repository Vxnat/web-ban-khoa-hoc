import CourseEnrollment from "../models/course_enrollment.model.js";
import Course from "../models/course.model.js";
import { StatusCodes } from "http-status-codes";
import CustomError from "../exception/CustomError.js";
import { Op, QueryTypes, Sequelize } from "sequelize";
import CourseProgress from "../models/course_progress.model.js";
import { sequelize } from "../config/db.js";

class CourseEnrollmentService {
  // [GET] /me
  async getMyCourseEnrollments(user_id, query) {
    try {
      const { keyword, instructor, last_activity, status } = query;
      const limit = Number(query.limit) || 4;
      const page = Number(query.page) || 1;
      const offset = (page - 1) * limit;
      const courseWhere = {};
      let progressWhere = {};
      const orderClause = [["enrolled_at", "DESC"]];

      // Lọc theo tiêu đề
      if (keyword) courseWhere.title = { [Op.like]: `%${keyword}%` };

      // Lọc theo lần cuối học
      if (last_activity && last_activity !== "all") {
        if (last_activity === "recent") {
          orderClause.push([
            [Sequelize.literal("`course->progress`.`last_activity` DESC")],
          ]);
        } else if (last_activity === "oldest") {
          orderClause.push([
            [Sequelize.literal("`course->progress`.`last_activity` ASC")],
          ]);
        }
      }

      if (status && status !== "all") {
        if (status === "learned") {
          progressWhere = {
            [Op.or]: [{ completed_percent: { [Op.gt]: 0 } }],
          };
        } else if (status === "not-learned") {
          progressWhere = {
            [Op.or]: [{ completed_percent: 0 }, { completed_percent: null }],
          };
        }
      }

      // Lọc theo giảng viên
      if (instructor && instructor !== "all")
        courseWhere.instructor_id = instructor;

      const result = await CourseEnrollment.findAndCountAll({
        where: { user_id },
        attributes: ["id"],
        include: [
          {
            model: Course,
            where: courseWhere,
            as: "course",
            attributes: [
              "id",
              "title",
              "slug",
              "thumbnail",
              [
                Sequelize.literal(
                  `(SELECT name FROM users u WHERE u.id = course.instructor_id)`
                ),
                "instructor",
              ],
            ],
            include: [
              {
                model: CourseProgress,
                where: progressWhere,
                as: "progress",
                attributes: ["completed_percent", "is_completed"],
              },
            ],
          },
        ],
        order: orderClause,
        limit,
        offset,
      });
      return {
        data: result.rows,
        total: result.count,
        totalPages: Math.ceil(result.count / limit),
      };
    } catch (error) {
      throw error;
    }
  }

  // Tạo khóa học cho người dùng
  async createCourseEnrollment(data, options = {}) {
    try {
      const courseEnrollment = await CourseEnrollment.create(data, {
        transaction: options.transaction,
      });
      return courseEnrollment;
    } catch (error) {
      throw error;
    }
  }

  // Kiem tra người dung da dang ky khóa hoc chua
  async isUserOwnCourse(user_id, course_id) {
    try {
      const result = await CourseEnrollment.findOne({
        where: { user_id, course_id },
      });
      return !!result;
    } catch (error) {
      throw error;
    }
  }

  // Dem so luong hoc vien cua ban
  async countMyStudents(user_id) {
    try {
      const result = await sequelize.query(
        `
        SELECT count(DISTINCT ce.user_id) as total from course_enrollments ce
        join courses c on c.id = ce.course_id
        where c.instructor_id = :user_id;
        `,
        {
          replacements: { user_id },
          type: QueryTypes.SELECT,
        }
      );
      return result[0].total;
    } catch (error) {
      throw error;
    }
  }
}

export default new CourseEnrollmentService();
