import InstructorEarningService from "../services/instructor_earning.service.js";
import { StatusCodes } from "http-status-codes";
import CustomError from "../exception/CustomError.js";

class InstructorEarningController {
  async getMyTotalBalance(req, res, next) {
    try {
      const response = await InstructorEarningService.getMyTotalBalance(
        req.user.uid
      );
      res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }
}

export default new InstructorEarningController();
