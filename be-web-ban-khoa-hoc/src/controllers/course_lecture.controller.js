import CourseLectureService from "../services/course_lecture.service.js";
import { StatusCodes } from "http-status-codes";
import CustomError from "../exception/CustomError.js";

class CourseLectureController {
  async createLecture(req, res, next) {
    try {
      await CourseLectureService.createLecture(req.body);
      return res.status(StatusCodes.CREATED).send();
    } catch (error) {
      next(error);
    }
  }

  async updateLecture(req, res, next) {
    try {
      await CourseLectureService.updateLecture(req.params.id, req.body);
      return res.status(StatusCodes.OK).send();
    } catch (error) {
      next(error);
    }
  }

  async updateOrder(req, res, next) {
    try {
      await CourseLectureService.updateOrder(req.body);
      return res.status(StatusCodes.OK).send();
    } catch (error) {
      next(error);
    }
  }

  async deleteLecture(req, res, next) {
    try {
      await CourseLectureService.deleteLecture(req.params.id);
      return res.status(StatusCodes.OK).send();
    } catch (error) {
      next(error);
    }
  }
}

export default new CourseLectureController();
