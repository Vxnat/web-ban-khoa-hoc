import Course from "../models/course.model.js";
import CourseSection from "../models/course_section.model.js";
import CourseLecture from "../models/course_lecture.model.js";
import LectureProgress from "../models/lecture_progress.model.js";
import FavoriteCourse from "../models/favorite_course.model.js";
import CourseEnrollment from "../models/course_enrollment.model.js";
import Cart from "../models/cart.model.js";
import Category from "../models/category.model.js";
import User from "../models/user.model.js";
import CategoryService from "./category.service.js";
import CourseEnrollmentService from "./course_enrollment.service.js";
import UserService from "./user.service.js";
import UserNotificationService from "./user_notification.service.js";
import { StatusCodes } from "http-status-codes";
import CustomError from "../exception/CustomError.js";
import { sequelize } from "../config/db.js";
import { Op, QueryTypes, Sequelize } from "sequelize";

class CourseService {
  // Lay du lieu ---------------

  // [GET] /:id
  async getCourseById(id) {
    try {
      const c = await Course.findByPk(id, {
        attributes: [
          "id",
          "title",
          "benefits",
          "description",
          "introduction",
          "thumbnail",
          "original_price",
          "discounted_price",
          "instructor_id",
        ],
        include: [
          {
            model: Category,
            attributes: ["id"],
            through: {
              attributes: [],
            },
            required: false,
          },
        ],
      });
      if (!c)
        throw new CustomError("Không tìm thấy khóa học", StatusCodes.NOT_FOUND);
      return { data: c };
    } catch (error) {
      throw error;
    }
  }

  // [GET] /
  async getAllCourses(query) {
    try {
      const { status, keyword, time } = query;
      const limit = Number(query.limit) || 8;
      const page = Number(query.page) || 1;
      const offset = (page - 1) * limit;
      const whereConditions = {};
      const orderClauses = [["status", "ASC"]];
      if (status && status != "all") whereConditions.status = status;
      if (keyword) whereConditions.title = keyword;
      if (time) orderClauses.push(["created_at", "ASC"]);
      const result = await Course.findAndCountAll({
        attributes: [
          "id",
          "title",
          "status",
          "thumbnail",
          "original_price",
          "discounted_price",
          "created_at",
        ],
        where: whereConditions,
        include: [
          {
            model: User,
            as: "instructor",
            attributes: ["id", "avatar_url", "name"],
          },
        ],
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

  // [GET] /top
  async getTopCourses(user_id) {
    try {
      const result = await sequelize.query(
        `
      SELECT 
        c.id,
        c.title,
        c.slug,
        c.description,
        c.benefits,
        c.introduction,
        c.thumbnail,
        c.original_price,
        c.discounted_price,
        c.created_at,
        i.name as instructor,
        AVG(r.stars) as average_rating,
        CASE WHEN :user_id IS NOT NULL AND EXISTS (
          SELECT 1 FROM favorite_courses fc WHERE fc.course_id = c.id AND fc.user_id = :user_id
        ) THEN TRUE ELSE FALSE END AS is_favorite_course,
        CASE WHEN :user_id IS NOT NULL AND EXISTS (
          SELECT 1 FROM carts ca WHERE ca.course_id = c.id AND ca.user_id = :user_id
        ) THEN TRUE ELSE FALSE END AS is_cart_item,
        CASE WHEN :user_id IS NOT NULL AND EXISTS (
          SELECT 1 FROM course_enrollments ce WHERE ce.course_id = c.id AND ce.user_id = :user_id
        ) THEN TRUE ELSE FALSE END AS is_course_enrollment
      FROM courses c
      JOIN users i ON c.instructor_id = i.id
      LEFT JOIN ratings r ON c.id = r.course_id
      WHERE c.status = 'approved'
      GROUP BY c.id, i.name
      ORDER BY c.created_at DESC
      LIMIT 8;
      `,
        {
          replacements: { user_id },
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

  // [GET] /enrolled-user-courses
  async getUserEnrolledCourses(user_id) {
    try {
      const result = await sequelize.query(
        `
        SELECT 
          c.id,
          c.title,
          c.slug,
          c.description,
          c.benefits,
          c.introduction,
          c.thumbnail,
          c.original_price,
          c.discounted_price,
          c.created_at,
          i.name as instructor,
          AVG(r.stars) as average_rating,
          CASE WHEN :user_id IS NOT NULL AND EXISTS (
          SELECT 1 FROM favorite_courses fc WHERE fc.course_id = c.id AND fc.user_id = :user_id
        ) THEN TRUE ELSE FALSE END AS is_favorite_course,
        CASE WHEN :user_id IS NOT NULL AND EXISTS (
          SELECT 1 FROM carts ca WHERE ca.course_id = c.id AND ca.user_id = :user_id
        ) THEN TRUE ELSE FALSE END AS is_cart_item,
        CASE WHEN :user_id IS NOT NULL AND EXISTS (
          SELECT 1 FROM course_enrollments ce WHERE ce.course_id = c.id AND ce.user_id = :user_id
        ) THEN TRUE ELSE FALSE END AS is_course_enrollment
        FROM courses c
        JOIN users i ON c.instructor_id = i.id
        JOIN course_enrollments ce2 ON ce2.course_id = c.id
        LEFT JOIN ratings r ON c.id = r.course_id
        WHERE c.status = 'approved'
        GROUP BY c.id, i.name
        LIMIT 8;
        `,
        {
          replacements: { user_id },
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

  // [GET] /new
  async getNewCourses(user_id) {
    try {
      const result = await sequelize.query(
        `
        SELECT 
          c.id,
          c.title,
          c.slug,
          c.description,
          c.benefits,
          c.introduction,
          c.thumbnail,
          c.original_price,
          c.discounted_price,
          c.created_at,
          i.name as instructor,
          AVG(r.stars) as average_rating,
          CASE WHEN :user_id IS NOT NULL AND EXISTS (
          SELECT 1 FROM favorite_courses fc WHERE fc.course_id = c.id AND fc.user_id = :user_id
        ) THEN TRUE ELSE FALSE END AS is_favorite_course,
        CASE WHEN :user_id IS NOT NULL AND EXISTS (
          SELECT 1 FROM carts ca WHERE ca.course_id = c.id AND ca.user_id = :user_id
        ) THEN TRUE ELSE FALSE END AS is_cart_item,
        CASE WHEN :user_id IS NOT NULL AND EXISTS (
          SELECT 1 FROM course_enrollments ce WHERE ce.course_id = c.id AND ce.user_id = :user_id
        ) THEN TRUE ELSE FALSE END AS is_course_enrollment
        FROM courses c
        JOIN users i ON c.instructor_id = i.id
        LEFT JOIN ratings r ON c.id = r.course_id
        WHERE c.status = 'approved' and c.published_at >= DATE_SUB(NOW(), INTERVAL 3 MONTH)
        GROUP BY c.id, i.name
        LIMIT 8;
        `,
        {
          replacements: { user_id },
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

  // [GET] /:slug/detail
  async getCourseDetail(user_id, slug) {
    try {
      const result = await Course.findOne({
        where: { slug },
        attributes: [
          "id",
          "title",
          "description",
          "thumbnail",
          "introduction",
          "benefits",
          "original_price",
          "discounted_price",
          [
            Sequelize.literal(
              `(SELECT cc.category_id FROM course_categories cc WHERE cc.course_id = course.id LIMIT 1)`
            ),
            "category_id",
          ],
          [
            Sequelize.literal(
              `CASE WHEN :user_id IS NOT NULL AND EXISTS (
              SELECT 1 FROM favorite_courses fc WHERE fc.course_id = course.id AND fc.user_id = :user_id
            ) THEN true ELSE false END`
            ),
            "is_favorite_course",
          ],
          [
            Sequelize.literal(
              `CASE WHEN :user_id IS NOT NULL AND EXISTS (
              SELECT 1 FROM carts ca WHERE ca.course_id = course.id AND ca.user_id = :user_id
            ) THEN true ELSE false END`
            ),
            "is_cart_item",
          ],
          [
            Sequelize.literal(
              `CASE WHEN :user_id IS NOT NULL AND EXISTS (
              SELECT 1 FROM course_enrollments ce WHERE ce.course_id = course.id AND ce.user_id = :user_id
            ) THEN true ELSE false END`
            ),
            "is_course_enrollment",
          ],
        ],
        include: [
          {
            model: CourseSection,
            as: "sections",
            attributes: { exclude: ["course_id", "updated_at"] },
            order: [["order", "ASC"]],
            include: [
              {
                model: CourseLecture,
                as: "lectures",
                attributes: { exclude: ["section_id", "updated_at"] },
                order: [["order", "ASC"]],
              },
            ],
          },
          {
            model: User,
            as: "instructor",
            attributes: ["id", "name"],
          },
        ],
        replacements: { user_id }, // 👈 để truyền param vào literal
      });

      if (!result)
        throw new CustomError("Không tìm thấy khóa học", StatusCodes.NOT_FOUND);

      return { data: result.get({ plain: true }) };
    } catch (error) {
      throw error;
    }
  }

  // [GET] /search
  async searchCourse(user_id, query) {
    try {
      let { rating, sort, category, keyword } = query || {};
      const limit = Number(query?.limit) || 9;
      const page = Number(query?.page) || 1;
      const offset = (page - 1) * limit;

      // whitelist sort
      const allowedSorts = ["newest", "price_desc", "price_asc", "rating_desc"];
      sort = allowedSorts.includes(sort) ? sort : "newest";

      let orderClause = "c.published_at DESC";
      // Sắp xếp
      if (sort === "price_desc") orderClause = "c.original_price DESC";
      else if (sort === "price_asc") orderClause = "c.original_price ASC";
      else if (sort === "rating_desc") orderClause = "average_rating DESC";

      // build where & having condition safely
      const whereConditions = ["c.status = 'approved'"];

      // Lọc theo danh mục
      let categories = [];
      if (category && category !== "all") {
        // Lấy danh sách mức con
        categories = await CategoryService.getDescendantCategoryIds(category);
        whereConditions.push("cc.category_id IN (:categories)");
      }

      // Lọc theo keyword
      if (keyword) whereConditions.push("c.title LIKE :keyword");

      const havingConditions = [];
      // Lọc theo rating
      if (rating) havingConditions.push("AVG(r.stars) >= :rating");

      const whereClause = whereConditions.length
        ? "WHERE " + whereConditions.join(" AND ")
        : "";
      const havingClause = havingConditions.length
        ? "HAVING " + havingConditions.join(" AND ")
        : "";

      const mainQuery = `
      SELECT c.id,
        c.title,
        c.slug,
        c.description,
        c.benefits,
        c.original_price,
        c.discounted_price,
        c.thumbnail,
        c.published_at,
        IFNULL(AVG(r.stars), 0) AS average_rating,
        CASE WHEN :user_id IS NOT NULL AND EXISTS (
          SELECT 1 FROM favorite_courses fc WHERE fc.course_id = c.id AND fc.user_id = :user_id
        ) THEN TRUE ELSE FALSE END AS is_favorite_course,
        CASE WHEN :user_id IS NOT NULL AND EXISTS (
          SELECT 1 FROM carts ca WHERE ca.course_id = c.id AND ca.user_id = :user_id
        ) THEN TRUE ELSE FALSE END AS is_cart_item,
        CASE WHEN :user_id IS NOT NULL AND EXISTS (
          SELECT 1 FROM course_enrollments ce WHERE ce.course_id = c.id AND ce.user_id = :user_id
        ) THEN TRUE ELSE FALSE END AS is_course_enrollment
      FROM courses c 
      JOIN course_categories cc ON c.id = cc.course_id
      JOIN users i ON c.instructor_id = i.id
      LEFT JOIN ratings r ON c.id = r.course_id
      ${whereClause}
      GROUP BY c.id
      ${havingClause}
      ORDER BY ${orderClause}
      LIMIT :limit OFFSET :offset
    `;

      const countQuery = `
      SELECT COUNT(*) AS count FROM (
        SELECT c.id
        FROM courses c 
        JOIN course_categories cc ON c.id = cc.course_id
        LEFT JOIN ratings r ON c.id = r.course_id
        ${whereClause}
        GROUP BY c.id
        ${havingClause}
      ) AS sub
    `;

      const replacements = {
        categories: category ? categories : null,
        rating: rating || null,
        keyword: keyword ? `%${keyword}%` : null,
        limit,
        offset,
        user_id,
      };

      const result = await sequelize.query(mainQuery, {
        replacements,
        type: QueryTypes.SELECT,
      });

      const countRes = await sequelize.query(countQuery, {
        replacements,
        type: QueryTypes.SELECT,
      });

      const total = countRes[0] ? Number(countRes[0].count) : 0;

      return {
        data: result,
        total,
        totalPages: Math.ceil(total / limit) || 0,
      };
    } catch (error) {
      throw error;
    }
  }

  // [GET] /related
  async getRelatedCourses(user_id, courseId, categoryId) {
    try {
      let categories = await CategoryService.getRelatedCategoryIds(categoryId);

      const mainQuery = `
      SELECT c.id,
        c.title,
        c.slug,
        c.description,
        c.benefits,
        c.original_price,
        c.discounted_price,
        c.thumbnail,
        c.published_at,
        i.name as instructor,
        IFNULL(AVG(r.stars), 0) AS average_rating,
        CASE WHEN :user_id IS NOT NULL AND EXISTS (
          SELECT 1 FROM favorite_courses fc WHERE fc.course_id = c.id AND fc.user_id = :user_id
        ) THEN TRUE ELSE FALSE END AS is_favorite_course
      FROM courses c 
      JOIN course_categories cc ON c.id = cc.course_id
      JOIN users i ON c.instructor_id = i.id
      LEFT JOIN ratings r ON c.id = r.course_id
      WHERE c.id != :courseId and cc.category_id IN (:categories)
      GROUP BY c.id
      ORDER BY average_rating DESC
      LIMIT 3
    `;

      const replacements = {
        categories,
        courseId,
        user_id,
      };

      const result = await sequelize.query(mainQuery, {
        replacements,
        type: QueryTypes.SELECT,
      });

      return { data: result };
    } catch (error) {
      throw error;
    }
  }

  // [GET] /:id/content
  async getCourseContent(user_id, courseId) {
    try {
      const user = UserService.getMyInfo(user_id);

      if (user.role === "student") {
        const isEnrolled = await CourseEnrollmentService.isUserOwnCourse(
          user_id,
          courseId
        );

        // Khoa hoc chua dang ky
        if (!isEnrolled)
          throw new CustomError(
            "Khóa học chưa đăng ký",
            StatusCodes.BAD_REQUEST
          );
      } else if (user.role === "instructor") {
        const isMyCourse = await Course.findOne({
          where: { id: courseId, instructor_id: user_id },
        });

        // Khong phai khoa hoc cua ban
        if (!isMyCourse)
          throw new CustomError(
            "Bạn không có quyền truy cập",
            StatusCodes.UNAUTHORIZED
          );
      }

      const result = await Course.findOne({
        where: {
          id: courseId,
          status: {
            [Op.ne]: "draft",
          },
        },
        attributes: [
          "id",
          "title",
          "status",
          "introduction",
          "thumbnail",
          "benefits",
          "description",
        ],
        include: [
          {
            model: CourseSection,
            as: "sections",
            attributes: ["id", "title", "order"],
            include: [
              {
                model: CourseLecture,
                as: "lectures",
                attributes: [
                  "id",
                  "title",
                  "video_url",
                  "duration",
                  "preview_allowed",
                  "order",
                ],
                include: [
                  {
                    model: LectureProgress,
                    as: "progress",
                    attributes: [
                      "id",
                      "watched_duration",
                      "is_completed",
                      "last_watched_at",
                    ],
                  },
                ],
              },
            ],
          },
        ],
        order: [
          [{ model: CourseSection, as: "sections" }, "order", "ASC"],
          [
            { model: CourseSection, as: "sections" },
            { model: CourseLecture, as: "lectures" },
            "order",
            "ASC",
          ],
        ],
      });

      return { data: result };
    } catch (error) {
      throw error;
    }
  }

  // [GET] /me
  async getMyCourses(user_id, query) {
    try {
      const { keyword, status, studentSort } = query;
      const limit = Number(query.limit) || null;
      const page = Number(query.page) || 1;
      const offset = limit ? (page - 1) * limit : null;

      let orderClause = "total_students DESC";
      let whereConditions = "c.instructor_id = :user_id";
      const replacements = {
        user_id,
      };

      if (keyword) {
        whereConditions += ` and c.title like :keyword`;
        replacements.keyword = `%${keyword}%`;
      }
      if (status && status != "all") {
        whereConditions += ` and c.status = :status`;
        replacements.status = status;
      }
      if (studentSort && studentSort == "asc") {
        orderClause = "total_students ASC";
      }

      let limitOffsetClause = "";
      if (limit) {
        replacements.limit = limit;
        replacements.offset = offset;
        limitOffsetClause = "limit :limit offset :offset";
      }

      const result = await sequelize.query(
        `
        SELECT c.id , c.title , c.thumbnail , c.original_price , c.discounted_price , c.status , c.created_at , count(ce.id) as total_students FROM courses c
        left join course_enrollments ce on c.id = ce.course_id
        where ${whereConditions}
        group by c.id
        order by ${orderClause}
        ${limitOffsetClause}
      `,
        {
          replacements,
          type: QueryTypes.SELECT,
        }
      );

      const totalResult = await sequelize.query(
        `
        SELECT count(c.id) as total FROM courses c
        where ${whereConditions}
      `,
        {
          replacements,
          type: QueryTypes.SELECT,
        }
      );

      const totalPages = Math.ceil(totalResult[0].total / limit);

      return { data: result, total: result.length, totalPages };
    } catch (error) {
      throw error;
    }
  }

  // Xu ly du lieu ---------------

  // [POST] /
  async createCourse(user_id, data) {
    try {
      await Course.create({
        ...data,
        instructor_id: user_id,
      });
    } catch (error) {
      throw error;
    }
  }

  // [PUT] /:id
  async updateCourse(user_id, courseId, data) {
    try {
      const c = await Course.findOne({
        where: { id: courseId, instructor_id: user_id },
      });

      if (!c)
        throw new CustomError("Không tìm thấy khóa học", StatusCodes.NOT_FOUND);

      await c.update(data);
    } catch (error) {
      throw error;
    }
  }

  // Xử lý dữ liệu (admin) ---------------

  // [PUT] /:id/approve
  async approveCourse(courseId) {
    try {
      const c = await Course.findByPk(courseId);
      if (!c)
        throw new CustomError("Không tìm thấy khóa học", StatusCodes.NOT_FOUND);

      if (c.status !== "pending")
        throw new CustomError(
          "Trạng thái khóa học không hợp lệ",
          StatusCodes.BAD_REQUEST
        );

      await c.update({ status: "approved", published_at: new Date() });

      await UserNotificationService.createUserNotification({
        user_id: c.instructor_id,
        type: "course",
        course_id: c.id,
        title: "Cập nhật trạng thái khóa học",
        content: `Khóa học "${c.title}" đã được phê duyệt.`,
        is_important: true,
      });
    } catch (error) {
      throw error;
    }
  }

  // [PUT] /:id/reject
  async rejectCourse(courseId, reason) {
    try {
      const c = await Course.findByPk(courseId);
      if (!c)
        throw new CustomError("Không tìm thấy khóa học", StatusCodes.NOT_FOUND);

      if (c.status !== "pending")
        throw new CustomError(
          "Trạng thái khóa học không hợp lệ",
          StatusCodes.BAD_REQUEST
        );

      await c.update({ status: "rejected" });

      await UserNotificationService.createUserNotification({
        user_id: c.instructor_id,
        type: "course",
        course_id: c.id,
        title: "Cập nhật trạng thái khóa học",
        content: `Khóa học "${c.title}" đã bị từ chối. Lý do: ${reason}`,
        is_important: true,
      });
    } catch (error) {
      throw error;
    }
  }

  // [PUT] /:id/block
  async blockCourse(courseId, reason) {
    try {
      const c = await Course.findByPk(courseId);

      if (!c)
        throw new CustomError("Không tìm thấy khóa học", StatusCodes.NOT_FOUND);

      if (c.status !== "approved")
        throw new CustomError(
          "Trạng thái khóa học không hợp lệ",
          StatusCodes.BAD_REQUEST
        );

      await c.update({ status: "blocked" });

      await UserNotificationService.createUserNotification({
        user_id: c.instructor_id,
        type: "course",
        course_id: c.id,
        title: "Cập nhật trạng thái khóa học",
        content: `Khóa học "${c.title}" đã bị khóa. Lý do: ${reason}`,
        is_important: true,
      });
    } catch (error) {
      throw error;
    }
  }

  // [PUT] /:id/unblock
  async unblockCourse(courseId) {
    try {
      const c = await Course.findByPk(courseId);
      if (!c)
        throw new CustomError("Không tìm thấy khóa học", StatusCodes.NOT_FOUND);

      if (c.status !== "blocked")
        throw new CustomError(
          "Trạng thái khóa học không hợp lệ",
          StatusCodes.BAD_REQUEST
        );

      await c.update({ status: "approved", published_at: new Date() });

      await UserNotificationService.createUserNotification({
        user_id: c.instructor_id,
        type: "course",
        course_id: c.id,
        title: "Cập nhật trạng thái khóa học",
        content: `Khóa học "${c.title}" đã được mở khóa.`,
        is_important: true,
      });
    } catch (error) {
      throw error;
    }
  }

  // [PUT] /:id/pending
  async pendingCourse(courseId) {
    try {
      const c = await Course.findByPk(courseId);
      if (!c)
        throw new CustomError("Không tìm thấy khóa học", StatusCodes.NOT_FOUND);

      if (c.status !== "draft" && c.status !== "rejected")
        throw new CustomError(
          "Trạng thái khóa học không hợp lệ",
          StatusCodes.BAD_REQUEST
        );

      await c.update({ status: "pending" });
    } catch (error) {
      throw error;
    }
  }

  // [DELETE] /:id
  async deleteCourse(courseId) {
    try {
      const c = await Course.findByPk(courseId);
      if (!c)
        throw new CustomError("Không tìm thấy khóa học", StatusCodes.NOT_FOUND);

      await c.destroy();
    } catch (error) {
      throw error;
    }
  }

  // Dem so luong khoa hoc cua ban than
  async countMyCourses(user_id) {
    try {
      const result = await Course.count({
        where: { instructor_id: user_id },
      });
      return result;
    } catch (error) {
      throw error;
    }
  }

  // Dem so luong khoa hoc
  async getTotalCourses() {
    try {
      const totalCourses = await Course.count();
      return totalCourses;
    } catch (error) {
      throw error;
    }
  }
}

export default new CourseService();
