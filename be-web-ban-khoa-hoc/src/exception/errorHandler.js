import { StatusCodes } from "http-status-codes";
const errorHandler = (err, req, res, next) => {
  if (!err.statusCode) err.statusCode = StatusCodes.INTERNAL_SERVER_ERROR;
  const responseError = {
    code: err.statusCode,
    message: err.message || StatusCodes(err.statusCode),
  };
  res.status(responseError.code).json(responseError);
};

export default errorHandler;
