import LectureProgressService from "../services/lecture_progress.service.js";
import { StatusCodes } from "http-status-codes";

class LectureProgressController {
  async upsertLectureProgress(req, res, next) {
    try {
      await LectureProgressService.upsertLectureProgress(
        req.user.uid,
        req.body
      );
      return res.status(StatusCodes.OK).send();
    } catch (error) {
      next(error);
    }
  }
}

export default new LectureProgressController();
