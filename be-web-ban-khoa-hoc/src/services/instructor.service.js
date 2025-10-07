import CourseService from "./course.service.js";
import CourseEnrollmentService from "./course_enrollment.service.js";
import PaymentService from "./payment.service.js";
import RatingService from "./rating.service.js";
import { QueryTypes } from "sequelize";
import { sequelize } from "../config/db.js";

class InstructorService {
  // [GET] /dashboard
  async getMyDashboard(instructor_id) {
    const totalCourses = await CourseService.countMyCourses(instructor_id);
    const totalStudents = await CourseEnrollmentService.countMyStudents(
      instructor_id
    );
    const totalRevenues = await PaymentService.getMyTotalRevenues(
      instructor_id
    );
    const averageRating = await RatingService.getMyTotalAverageRatings(
      instructor_id
    );

    return {
      data: [
        {
          label: "Khóa học",
          value: totalCourses,
        },
        {
          label: "Học viên",
          value: totalStudents,
        },
        {
          label: "Doanh thu",
          value: totalRevenues.data.total_revenues,
        },
        {
          label: "Đánh giá TB",
          value: averageRating,
        },
      ],
    };
  }

  // [GET] /my-instructors
  async getMyInstructors(user_id) {
    try {
      const result = await sequelize.query(
        `
        SELECT DISTINCT u.id, u.name FROM users u
        join courses c on u.id = c.instructor_id
        join course_enrollments ce on ce.course_id = c.id
        where ce.user_id = :user_id;
        `,
        {
          replacements: { user_id },
          type: QueryTypes.SELECT,
        }
      );
      return { data: result };
    } catch (error) {
      throw error;
    }
  }

  // [GET] /:instructorId/info
  async getInstructorInfo(instructor_id) {
    try {
      const result = await sequelize.query(
        `
        SELECT name , avatar_url , bio , intro_video_url  FROM users
        where id = :instructor_id;
        `,
        {
          replacements: { instructor_id },
          type: QueryTypes.SELECT,
        }
      );
      return { data: result[0] };
    } catch (error) {
      throw error;
    }
  }

  // [GET] /:instructorId/courses
  async getCoursesByInstructorId(user_id, instructor_id, query) {
    try {
      const limit = Number(query?.limit) || 5;
      const page = Number(query?.page) || 1;
      const offset = (page - 1) * limit;
      const sqlQuery = `
      SELECT c.id,
        c.title,
        c.slug,
        c.benefits,
        c.original_price,
        c.discounted_price,
        c.thumbnail,
        c.published_at,
        count(cl.id) as total_lectures,
        sum(cl.duration) as total_durations,
        CASE WHEN :user_id IS NOT NULL AND EXISTS (
          SELECT 1 FROM favorite_courses fc WHERE fc.course_id = c.id AND fc.user_id = :user_id
        ) THEN TRUE ELSE FALSE END AS is_favorite_course
      FROM courses c
      JOIN course_sections cs on cs.course_id = c.id
      join course_lectures cl on cl.section_id = cs.id
      `;
      const mainQuery = `
      ${sqlQuery}
      WHERE c.instructor_id = :instructor_id AND c.status = 'approved'
      GROUP BY c.id
      ORDER BY c.published_at DESC
      LIMIT :limit OFFSET :offset
    `;

      const replacements = {
        instructor_id,
        user_id,
        limit,
        offset,
      };

      const countQuery = `
      Select count(*) as count from courses c
      where c.instructor_id = :instructor_id
      `;

      const result = await sequelize.query(mainQuery, {
        replacements,
        type: QueryTypes.SELECT,
      });

      const countResult = await sequelize.query(countQuery, {
        replacements: { instructor_id },
        type: QueryTypes.SELECT,
      });

      const totalPages = Math.ceil(countResult[0].count / limit);

      return { data: result, total: result.length, totalPages };
    } catch (error) {
      throw error;
    }
  }

  // [GET] /course/:courseId/students
  async getMyStudents(user_id, course_id, query) {
    try {
      const { keyword } = query;
      const limit = Number(query.limit) || 5;
      const page = Number(query.page) || 1;
      const offset = (page - 1) * limit;

      let whereConditions = "c.id = :course_id and c.instructor_id = :user_id";
      const replacements = { course_id, user_id, limit, offset };

      if (keyword) {
        whereConditions += ` and s.name like :keyword`;
        replacements.keyword = `%${keyword}%`;
      }

      const result = await sequelize.query(
        `
        SELECT s.id , s.name , r.stars as rating , cp.completed_percent , cp.is_completed FROM courses c
        join course_progress cp on c.id = cp.course_id
        join users as s on cp.user_id = s.id
        join ratings as r on r.user_id = s.id and r.course_id = c.id
        where ${whereConditions}
        limit :limit offset :offset
        `,
        {
          replacements,
          type: QueryTypes.SELECT,
        }
      );

      const countResult = await sequelize.query(
        `
        SELECT count(*) as count FROM courses c
        join course_progress cp on c.id = cp.course_id
        join users as s on cp.user_id = s.id
        join ratings as r on r.user_id = s.id and r.course_id = c.id
        where ${whereConditions};
        `,
        {
          replacements,
          type: QueryTypes.SELECT,
        }
      );

      const totalStudent = await sequelize.query(
        `
        SELECT c.id, COALESCE(count(ce.id),0) as total_students from courses c 
        left join course_enrollments ce on c.id = ce.course_id
        where c.id = :course_id
        GROUP by c.id;
      `,
        {
          replacements: { course_id },
          type: QueryTypes.SELECT,
        }
      );

      const totalPages = Math.ceil(countResult[0].count / limit);

      return {
        data: result,
        total: result.length,
        totalPages,
        totalStudent: totalStudent[0].total_students,
      };
    } catch (error) {
      throw error;
    }
  }
}

export default new InstructorService();
