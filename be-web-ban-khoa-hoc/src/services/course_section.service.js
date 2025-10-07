import CourseSection from "../models/course_section.model.js";
import { StatusCodes } from "http-status-codes";
import CustomError from "../exception/CustomError.js";

class CourseSectionService {
  // [POST] /
  async createSection(data) {
    try {
      const currentCount = await CourseSection.count({
        where: { course_id: data.course_id },
      });
      await CourseSection.create({
        ...data,
        order: currentCount + 1,
      });
    } catch (error) {
      throw error;
    }
  }

  // [PUT] /:id
  async updateSection(id, data) {
    try {
      const s = await CourseSection.findByPk(id);
      if (!s) {
        throw new CustomError("Không tìm thấy chương", StatusCodes.NOT_FOUND);
      }
      await s.update(data);
    } catch (error) {
      throw error;
    }
  }

  // [PUT] /:id/order
  async updateOrder(data) {
    try {
      await Promise.all(
        data.map((item) =>
          CourseSection.update(
            { order: item.order },
            {
              where: { id: item.id },
            }
          )
        )
      );
    } catch (error) {
      throw error;
    }
  }

  // [DELETE] /:id
  async deleteSection(id) {
    try {
      const s = await CourseSection.findByPk(id);
      if (!s) {
        throw new CustomError("Không tìm thấy chương", StatusCodes.NOT_FOUND);
      }
      await s.destroy();
    } catch (error) {
      throw error;
    }
  }
}

export default new CourseSectionService();
