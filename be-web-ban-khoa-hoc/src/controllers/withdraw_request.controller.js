import WithdrawRequestService from "../services/withdraw_request.service.js";
import { StatusCodes } from "http-status-codes";

class WithdrawRequestController {
  async getMyWithdrawRequests(req, res, next) {
    try {
      const withdrawRequests =
        await WithdrawRequestService.getMyWithdrawRequests(req.user.uid);
      return res.status(StatusCodes.OK).json(withdrawRequests);
    } catch (error) {
      next(error);
    }
  }

  async createWithdrawRequest(req, res, next) {
    try {
      await WithdrawRequestService.createWithdrawRequest(
        req.user.uid,
        req.body
      );
      return res.status(StatusCodes.CREATED).send();
    } catch (error) {
      next(error);
    }
  }

  async deleteWithdrawRequest(req, res, next) {
    try {
      await WithdrawRequestService.deleteWithdrawRequest(
        req.user.uid,
        req.params.id
      );
      return res.status(StatusCodes.OK).send();
    } catch (error) {
      next(error);
    }
  }
}

export default new WithdrawRequestController();
