import UserNotificationService from "../services/user_notification.service.js";
import { StatusCodes } from "http-status-codes";

class UserNotificationController {
  async getMyNotifications(req, res, next) {
    try {
      const response = await UserNotificationService.getMyNotifications(
        req.user.uid,
        req.query
      );
      return res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }

  async getMyNotificationsPagination(req, res, next) {
    try {
      const response =
        await UserNotificationService.getMyNotificationsPagination(
          req.user.uid,
          req.query
        );
      return res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }

  async markAsRead(req, res, next) {
    try {
      await UserNotificationService.markAsRead(req.user.uid, req.body.ids);
      return res.status(StatusCodes.OK).send();
    } catch (error) {
      next(error);
    }
  }
}
export default new UserNotificationController();
