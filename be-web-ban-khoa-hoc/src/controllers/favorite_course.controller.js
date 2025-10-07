import FavoriteCourService from "../services/favorite_course.service.js";
import { StatusCodes } from "http-status-codes";

class FavoriteCourseController {
  async getMyFavoriteCourses(req, res, next) {
    try {
      const response = await FavoriteCourService.getMyFavoriteCourses(
        req.user.uid,
        req.query
      );
      return res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }

  async createFavoriteCourse(req, res, next) {
    try {
      await FavoriteCourService.createFavoriteCourse(
        req.user.uid,
        req.params.courseId
      );
      return res.status(StatusCodes.CREATED).send();
    } catch (error) {
      next(error);
    }
  }

  async deleteFavoriteCourse(req, res, next) {
    try {
      await FavoriteCourService.deleteFavoriteCourse(
        req.user.uid,
        req.params.courseId
      );
      return res.status(StatusCodes.OK).send();
    } catch (error) {
      next(error);
    }
  }
}

export default new FavoriteCourseController();
