import RatingService from "../services/rating.service.js";
import { StatusCodes } from "http-status-codes";

class RatingController {
  async getRatingsByCourseId(req, res, next) {
    try {
      const data = await RatingService.getRatingsByCourseId(
        req.params.courseId,
        req.query
      );
      return res.status(StatusCodes.OK).json(data);
    } catch (error) {
      next(error);
    }
  }

  async getRatingStatsByCourseId(req, res, next) {
    try {
      const data = await RatingService.getRatingStatsByCourseId(
        req.params.courseId
      );
      return res.status(StatusCodes.OK).json(data);
    } catch (error) {
      next(error);
    }
  }

  async checkUserRatedCourse(req, res, next) {
    try {
      const response = await RatingService.checkUserRatedCourse(
        req.user.uid,
        req.params.id
      );
      return res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }

  async createRating(req, res, next) {
    try {
      await RatingService.createRating(req.user.uid, req.params.id, req.body);
      return res.status(StatusCodes.CREATED).send();
    } catch (error) {
      next(error);
    }
  }
}

export default new RatingController();
