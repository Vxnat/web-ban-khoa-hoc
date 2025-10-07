import CourseSectionService from "../services/course_section.service.js";
import { StatusCodes } from "http-status-codes";

class CourseSectionController {
  async createSection(req, res, next) {
    try {
      await CourseSectionService.createSection(req.body);
      return res.status(StatusCodes.CREATED).send();
    } catch (error) {
      next(error);
    }
  }

  async updateSection(req, res, next) {
    try {
      await CourseSectionService.updateSection(req.params.id, req.body);
      return res.status(StatusCodes.OK).send();
    } catch (error) {
      next(error);
    }
  }

  async updateOrder(req, res, next) {
    try {
      await CourseSectionService.updateOrder(req.body);
      return res.status(StatusCodes.OK).send();
    } catch (error) {
      next(error);
    }
  }

  async deleteSection(req, res, next) {
    try {
      await CourseSectionService.deleteSection(req.params.id);
      return res.status(StatusCodes.OK).send();
    } catch (error) {
      next(error);
    }
  }
}

export default new CourseSectionController();
