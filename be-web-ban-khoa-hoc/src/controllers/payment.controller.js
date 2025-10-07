import PaymentService from "../services/payment.service.js";
import { StatusCodes } from "http-status-codes";
import CustomError from "../exception/CustomError.js";

class PaymentController {
  // ---- Thao tác ----
  async createPayment(req, res, next) {
    try {
      const response = await PaymentService.createPayment(
        req.user.uid,
        req.body
      );
      return res.status(StatusCodes.CREATED).json(response);
    } catch (error) {
      next(error);
    }
  }

  async cancelPayment(req, res, next) {
    try {
      await PaymentService.cancelPayment(req.params.id);
      return res.status(StatusCodes.OK).send();
    } catch (error) {
      next(error);
    }
  }

  async processMomoCallback(req, res, next) {
    try {
      await PaymentService.processMomoCallback(req.body);
      return res.status(StatusCodes.OK).send();
    } catch (error) {
      next(error);
    }
  }

  async processZalopayCallback(req, res, next) {
    try {
      await PaymentService.processZalopayCallback(req.body);
      return res.status(StatusCodes.OK).send();
    } catch (error) {
      next(error);
    }
  }

  // ---- Lấy dữ liệu ----

  async getMyPayments(req, res, next) {
    try {
      const response = await PaymentService.getMyPayments(
        req.user.uid,
        req.query
      );
      return res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }

  async getMyRevenues(req, res, next) {
    try {
      const response = await PaymentService.getMyRevenues(
        req.user.uid,
        req.query
      );
      return res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }

  async getMyTotalRevenues(req, res, next) {
    try {
      const response = await PaymentService.getMyTotalRevenues(
        req.user.uid,
        req.query
      );
      return res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }

  async getMyRevenuesByYear(req, res, next) {
    try {
      const response = await PaymentService.getMyRevenuesByYear(
        req.user.uid,
        req.query
      );
      return res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }

  async getMyRevenuesByCourse(req, res, next) {
    try {
      const response = await PaymentService.getMyRevenuesByCourse(
        req.user.uid,
        req.query
      );
      return res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }

  // ---- Lấy dữ liệu (admin) ----

  async getAllPayments(req, res, next) {
    try {
      const response = await PaymentService.getAllPayments(req.query);
      return res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }

  async getRevenuesByYear(req, res, next) {
    try {
      const response = await PaymentService.getRevenuesByYear(req.query);
      return res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }

  async getTotalRevenues(req, res, next) {
    try {
      const response = await PaymentService.getTotalRevenues(req.query);
      return res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }

  async getTopInstructors(req, res, next) {
    try {
      const response = await PaymentService.getTopInstructors(req.query);
      return res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }

  async getTopCourses(req, res, next) {
    try {
      const response = await PaymentService.getTopCourses(req.query);
      return res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }
}

export default new PaymentController();
