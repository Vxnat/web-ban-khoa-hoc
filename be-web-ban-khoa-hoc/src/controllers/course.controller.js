import CourseService from "../services/course.service.js";
import { StatusCodes } from "http-status-codes";

class CourseController {
  async getCourseById(req, res, next) {
    try {
      const result = await CourseService.getCourseById(req.params.id);
      res.status(StatusCodes.OK).json(result);
    } catch (error) {
      next(error);
    }
  }

  async getAllCourses(req, res, next) {
    try {
      const result = await CourseService.getAllCourses(req.query);
      res.status(StatusCodes.OK).json(result);
    } catch (error) {
      next(error);
    }
  }

  async getTopCourses(req, res, next) {
    try {
      const user_id = req.user?.uid || null;
      const result = await CourseService.getTopCourses(user_id);
      res.status(StatusCodes.OK).json(result);
    } catch (error) {
      next(error);
    }
  }

  async getUserEnrolledCourses(req, res, next) {
    try {
      const user_id = req.user?.uid || null;
      const result = await CourseService.getUserEnrolledCourses(user_id);
      res.status(StatusCodes.OK).json(result);
    } catch (error) {
      next(error);
    }
  }

  async getNewCourses(req, res, next) {
    try {
      const user_id = req.user?.uid || null;
      const result = await CourseService.getNewCourses(user_id);
      res.status(StatusCodes.OK).json(result);
    } catch (error) {
      next(error);
    }
  }

  async getCourseDetail(req, res, next) {
    try {
      const user_id = req.user?.uid || null;
      const result = await CourseService.getCourseDetail(
        user_id,
        req.params.slug
      );
      res.status(StatusCodes.OK).json(result);
    } catch (error) {
      next(error);
    }
  }

  async searchCourse(req, res, next) {
    try {
      const user_id = req.user?.uid || null;
      const result = await CourseService.searchCourse(user_id, req.query);
      res.status(StatusCodes.OK).json(result);
    } catch (error) {
      next(error);
    }
  }

  async getRelatedCourses(req, res, next) {
    try {
      const user_id = req.user?.uid || null;
      const result = await CourseService.getRelatedCourses(
        user_id,
        req.query.courseId,
        req.query.categoryId
      );
      res.status(StatusCodes.OK).json(result);
    } catch (error) {
      next(error);
    }
  }

  async getCourseContent(req, res, next) {
    try {
      const user_id = req.user?.uid || null;
      const result = await CourseService.getCourseContent(
        user_id,
        req.params.id
      );
      res.status(StatusCodes.OK).json(result);
    } catch (error) {
      next(error);
    }
  }

  async getMyCourses(req, res, next) {
    try {
      const user_id = req.user?.uid;
      const result = await CourseService.getMyCourses(user_id, req.query);
      res.status(StatusCodes.OK).json(result);
    } catch (error) {
      next(error);
    }
  }

  async createCourse(req, res, next) {
    try {
      const user_id = req.user?.uid;
      await CourseService.createCourse(user_id, req.body);
      res.status(StatusCodes.OK).send();
    } catch (error) {
      next(error);
    }
  }

  async updateCourse(req, res, next) {
    try {
      const user_id = req.user?.uid;
      await CourseService.updateCourse(user_id, req.params.id, req.body);
      res.status(StatusCodes.OK).send();
    } catch (error) {
      next(error);
    }
  }

  async approveCourse(req, res, next) {
    try {
      await CourseService.approveCourse(req.params.id);
      res.status(StatusCodes.OK).send();
    } catch (error) {
      next(error);
    }
  }

  async rejectCourse(req, res, next) {
    try {
      await CourseService.rejectCourse(req.params.id, req.body.reason);
      res.status(StatusCodes.OK).send();
    } catch (error) {
      next(error);
    }
  }

  async blockCourse(req, res, next) {
    try {
      await CourseService.blockCourse(req.params.id, req.body.reason);
      res.status(StatusCodes.OK).send();
    } catch (error) {
      next(error);
    }
  }

  async unblockCourse(req, res, next) {
    try {
      await CourseService.unblockCourse(req.params.id);
      res.status(StatusCodes.OK).send();
    } catch (error) {
      next(error);
    }
  }

  async pendingCourse(req, res, next) {
    try {
      await CourseService.pendingCourse(req.params.id);
      res.status(StatusCodes.OK).send();
    } catch (error) {
      next(error);
    }
  }

  async deleteCourse(req, res, next) {
    try {
      await CourseService.deleteCourse(req.params.id);
      res.status(StatusCodes.OK).send();
    } catch (error) {
      next(error);
    }
  }
}

export default new CourseController();
