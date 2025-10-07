import BannerService from "../services/banner.service.js";
import { StatusCodes } from "http-status-codes";

class BannerController {
  async getAllBanners(req, res, next) {
    try {
      const response = await BannerService.getAllBanners();
      return res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }

  async getAllActiveBanners(req, res, next) {
    try {
      const response = await BannerService.getAllActiveBanners();
      return res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }

  async createBanner(req, res, next) {
    try {
      await BannerService.createBanner(req.body);
      return res.status(StatusCodes.CREATED).send();
    } catch (error) {
      next(error);
    }
  }

  async updateBanner(req, res, next) {
    try {
      await BannerService.updateBanner(req.params.id, req.body);
      return res.status(StatusCodes.OK).send();
    } catch (error) {
      next(error);
    }
  }

  async updateOrderBanners(req, res, next) {
    try {
      await BannerService.updateOrderBanners(req.body);
      return res.status(StatusCodes.OK).send();
    } catch (error) {
      next(error);
    }
  }

  async deleteBanner(req, res, next) {
    try {
      await BannerService.deleteBanner(req.params.id);
      return res.status(StatusCodes.OK).send();
    } catch (error) {
      next(error);
    }
  }
}

export default new BannerController();
