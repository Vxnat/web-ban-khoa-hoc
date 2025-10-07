import CategoryService from "../services/category.service.js";
import { StatusCodes } from "http-status-codes";

class CategoryController {
  async getAllCategories(req, res, next) {
    try {
      const response = await CategoryService.getAllCategories(req.query);
      return res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }

  async getCategoryTree(req, res, next) {
    try {
      const response = await CategoryService.getCategoryTree();
      return res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }

  async getRelatedCategories(req, res, next) {
    try {
      const response = await CategoryService.getRelatedCategories(
        req.params.id
      );
      return res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }

  async createCategory(req, res, next) {
    try {
      await CategoryService.createCategory(req.body);
      return res.status(StatusCodes.OK).send();
    } catch (error) {
      next(error);
    }
  }

  async updateCategory(req, res, next) {
    try {
      await CategoryService.updateCategory(req.params.id, req.body);
      return res.status(StatusCodes.OK).send();
    } catch (error) {
      next(error);
    }
  }

  async deleteCategory(req, res, next) {
    try {
      await CategoryService.deleteCategory(req.params.id);
      return res.status(StatusCodes.OK).send();
    } catch (error) {
      next(error);
    }
  }
}

export default new CategoryController();
