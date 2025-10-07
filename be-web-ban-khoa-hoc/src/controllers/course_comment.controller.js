import CourseCommentService from "../services/course_comment.service.js";
import { StatusCodes } from "http-status-codes";

class CourseCommentController {
  async getParentComments(req, res, next) {
    try {
      const response = await CourseCommentService.getParentComments(
        req.params.courseId,
        {
          page: req.query.page,
          limit: req.query.limit,
        }
      );
      return res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }

  async getChildComments(req, res, next) {
    try {
      const response = await CourseCommentService.getChildComments(
        req.query.courseId,
        req.query.parentId
      );
      return res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }

  async createComment(req, res, next) {
    try {
      await CourseCommentService.createComment(req.user.uid, req.body);
      return res.status(StatusCodes.CREATED).send();
    } catch (error) {
      next(error);
    }
  }

  async updateComment(req, res, next) {
    try {
      await CourseCommentService.updateComment(req.params.id, req.body);
      return res.status(StatusCodes.OK).send();
    } catch (error) {
      next(error);
    }
  }

  async deleteComment(req, res, next) {
    try {
      await CourseCommentService.deleteComment(req.params.id);
      return res.status(StatusCodes.OK).send();
    } catch (error) {
      next(error);
    }
  }
}

export default new CourseCommentController();
