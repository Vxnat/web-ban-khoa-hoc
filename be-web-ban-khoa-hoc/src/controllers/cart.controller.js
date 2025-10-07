import CartService from "../services/cart.service.js";
import { StatusCodes } from "http-status-codes";

class CartController {
  async getMyCart(req, res, next) {
    try {
      const response = await CartService.getMyCart(req.user.uid);
      return res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }

  async createCartItem(req, res, next) {
    try {
      await CartService.createCartItem(req.user.uid, req.body);
      return res.status(StatusCodes.CREATED).send();
    } catch (error) {
      next(error);
    }
  }

  async deleteCartItem(req, res, next) {
    try {
      await CartService.deleteCartItem(req.user.uid, req.body.course_id);
      return res.status(StatusCodes.OK).send();
    } catch (error) {
      next(error);
    }
  }
}

export default new CartController();
