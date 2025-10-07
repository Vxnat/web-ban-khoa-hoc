import CourseEnrollmentService from "../services/course_enrollment.service.js";
import { StatusCodes } from "http-status-codes";
import CustomError from "../exception/CustomError.js";

class CourseEnrollmentController {
  async getMyCourseEnrollments(req, res, next) {
    try {
      const response = await CourseEnrollmentService.getMyCourseEnrollments(
        req.user.uid,
        req.query
      );
      res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }
}

export default new CourseEnrollmentController();
