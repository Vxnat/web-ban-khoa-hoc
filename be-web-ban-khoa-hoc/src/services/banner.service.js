import Banner from "../models/banner.model.js";
import { StatusCodes } from "http-status-codes";
import CustomError from "../exception/CustomError.js";

class BannerService {
  // [GET] /
  async getAllBanners() {
    try {
      const banners = await Banner.findAll({
        attributes: {
          exclude: ["created_at", "updated_at"],
        },
        order: [["order", "ASC"]],
      });
      return { data: banners };
    } catch (error) {
      throw error;
    }
  }

  // [GET] /active
  async getAllActiveBanners() {
    try {
      const banners = await Banner.findAll({
        attributes: {
          exclude: ["created_at", "updated_at", "order", "title", "is_active"],
        },
        where: {
          is_active: true,
        },
        order: [["order", "ASC"]],
      });
      return { data: banners };
    } catch (error) {
      throw error;
    }
  }

  // [POST] /
  async createBanner(data) {
    try {
      const currentCount = await Banner.count();

      await Banner.create({
        ...data,
        order: currentCount + 1,
      });
    } catch (error) {
      throw error;
    }
  }

  // [PUT] /:id
  async updateBanner(id, data) {
    try {
      const b = await Banner.findByPk(id);
      if (!b)
        throw new CustomError("Không tìm thấy banner", StatusCodes.NOT_FOUND);
      await b.update(data);
    } catch (error) {
      throw error;
    }
  }

  // [PUT] /order
  async updateOrderBanners(banners) {
    try {
      await Promise.all(
        banners.map((b) =>
          Banner.update({ order: b.order }, { where: { id: b.id } })
        )
      );
    } catch (error) {
      throw error;
    }
  }

  // [DELETE] /:id
  async deleteBanner(id) {
    try {
      const b = await Banner.findByPk(id);
      if (!b)
        throw new CustomError("Không tìm thấy banner", StatusCodes.NOT_FOUND);
      await b.destroy();
    } catch (error) {
      throw error;
    }
  }
}

export default new BannerService();
