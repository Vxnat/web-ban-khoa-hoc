import InstructorService from "../services/instructor.service.js";
import { StatusCodes } from "http-status-codes";
import CustomError from "../exception/CustomError.js";

class InstructorController {
  async getMyDashboard(req, res, next) {
    try {
      const response = await InstructorService.getMyDashboard(req.user.uid);
      return res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }

  async getMyInstructors(req, res, next) {
    try {
      const user_id = req.user.uid;
      const instructors = await InstructorService.getMyInstructors(user_id);
      return res.status(StatusCodes.OK).json(instructors);
    } catch (error) {
      next(error);
    }
  }

  async getInstructorInfo(req, res, next) {
    try {
      const instructor_id = req.params.instructorId;
      const response = await InstructorService.getInstructorInfo(instructor_id);
      return res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }

  async getCoursesByInstructorId(req, res, next) {
    try {
      const user_id = req.user?.uid || null;
      const response = await InstructorService.getCoursesByInstructorId(
        user_id,
        req.params.instructorId,
        req.query
      );
      res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }

  async getMyStudents(req, res, next) {
    try {
      const user_id = req.user.uid;
      const response = await InstructorService.getMyStudents(
        user_id,
        req.params.courseId,
        req.query
      );
      res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }
}

export default new InstructorController();
