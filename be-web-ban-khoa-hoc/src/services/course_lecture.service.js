import CourseLecture from "../models/course_lecture.model.js";
import { StatusCodes } from "http-status-codes";

class CourseLectureService {
  // [POST] /
  async createLecture(data) {
    try {
      const currentCount = await CourseLecture.count({
        where: { section_id: data.section_id },
      });
      await CourseLecture.create({
        ...data,
        order: currentCount + 1,
      });
    } catch (error) {
      throw error;
    }
  }

  // [PUT] /:id
  async updateLecture(id, data) {
    try {
      const l = await CourseLecture.findByPk(id);
      if (!l) {
        throw new CustomError("Không tìm thấy bài học", StatusCodes.NOT_FOUND);
      }
      await l.update(data);
    } catch (error) {
      throw error;
    }
  }

  // [PUT] /order
  async updateOrder(data) {
    try {
      await Promise.all(
        data.map((l) => {
          return CourseLecture.update(
            { order: l.order },
            { where: { id: l.id } }
          );
        })
      );
    } catch (error) {
      throw error;
    }
  }

  // [DELETE] /:id
  async deleteLecture(id) {
    try {
      const l = await CourseLecture.findByPk(id);
      if (!l) {
        throw new CustomError("Không tìm thấy bài học", StatusCodes.NOT_FOUND);
      }
      await l.destroy();
    } catch (error) {
      throw error;
    }
  }
}

export default new CourseLectureService();
