import AdminService from "../services/admin.service.js";
import { StatusCodes } from "http-status-codes";

class AdminController {
  async getMyDashboard(req, res, next) {
    try {
      const data = await AdminService.getMyDashboard();
      return res.status(StatusCodes.OK).json(data);
    } catch (error) {
      next(error);
    }
  }
}

export default new AdminController();
