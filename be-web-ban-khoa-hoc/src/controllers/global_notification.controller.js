import GLobalNotificationService from "../services/global_notification.service.js";
import { StatusCodes } from "http-status-codes";

class GlobalNotificationController {
  async getGlobalNotificationsPaginationByAdmin(req, res, next) {
    try {
      const response =
        await GLobalNotificationService.getGlobalNotificationsPaginationByAdmin(
          req.query
        );
      return res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }

  async getGlobalNotifications(req, res, next) {
    try {
      const response = await GLobalNotificationService.getGlobalNotifications(
        req.user.uid,
        req.user.role,
        req.query
      );
      return res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }

  async getGlobalNotificationsPagination(req, res, next) {
    try {
      const response =
        await GLobalNotificationService.getGlobalNotificationsPagination(
          req.user.uid,
          req.user.role,
          req.query
        );
      return res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }

  async createGlobalNotification(req, res, next) {
    try {
      await GLobalNotificationService.createGlobalNotification(req.body);
      return res.status(StatusCodes.CREATED).send();
    } catch (error) {
      next(error);
    }
  }

  async updateGlobalNotification(req, res, next) {
    try {
      const response = await GLobalNotificationService.updateGlobalNotification(
        req.params.id,
        req.body
      );
      return res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }

  async deleteGlobalNotification(req, res, next) {
    try {
      await GLobalNotificationService.deleteGlobalNotification(req.params.id);
      return res.status(StatusCodes.NO_CONTENT).send();
    } catch (error) {
      next(error);
    }
  }

  async markAsRead(req, res, next) {
    try {
      await GLobalNotificationService.markAsRead(req.user.uid, req.body.ids);
      return res.status(StatusCodes.OK).send();
    } catch (error) {
      next(error);
    }
  }
}

export default new GlobalNotificationController();
