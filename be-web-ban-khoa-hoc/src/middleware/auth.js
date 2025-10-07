import { auth, db } from "../config/firebase.js";
import { StatusCodes } from "http-status-codes";
import CustomError from "../exception/CustomError.js";

async function authenticateToken(req, res, next) {
  const token = req.headers.authorization?.split("Bearer ")[1];
  if (!token)
    throw new CustomError(
      "Bạn không có quyền truy cập",
      StatusCodes.UNAUTHORIZED
    );

  try {
    const decodedToken = await auth.verifyIdToken(token, true);

    // Truy vấn Firestore để lấy role của người dùng
    const userSnap = await db.doc(`users/${decodedToken.uid}`).get();

    // Gắn thông tin user vào req.user, bao gồm role từ Firestore . Su dung cho ham authorize
    req.user = {
      ...decodedToken,
      role: userSnap?.data()?.role || "student", // Mặc định là 'student' nếu không có role
    };

    next();
  } catch (error) {
    // Phân biệt lỗi chi tiết
    if (error.code === "auth/id-token-revoked") {
      return next(
        new CustomError("Phiên đăng nhập đã hết hạn", StatusCodes.UNAUTHORIZED)
      );
    }

    if (error.code === "auth/user-disabled") {
      return next(
        new CustomError("Tài khoản đã bị khóa", StatusCodes.FORBIDDEN)
      );
    }

    return next(
      new CustomError("Token không hợp lệ", StatusCodes.UNAUTHORIZED)
    );
  }
}

async function verifyToken(req, res, next) {
  const token = req.headers.authorization?.split("Bearer ")[1];
  if (!token) throw new CustomError("Không có token", StatusCodes.UNAUTHORIZED);

  try {
    const decodedToken = await auth.verifyIdToken(token);

    req.user = decodedToken;
    next();
  } catch (error) {
    if (error.code === "auth/user-disabled") {
      return next(
        new CustomError("Tài khoản của bạn đã bị khóa", StatusCodes.FORBIDDEN)
      );
    }

    return next(
      new CustomError("Token không hợp lệ", StatusCodes.UNAUTHORIZED)
    );
  }
}

async function optionalAuth(req, res, next) {
  const token = req.headers.authorization?.split("Bearer ")[1];

  if (token) {
    try {
      const decodedToken = await auth.verifyIdToken(token);

      req.user = decodedToken;
    } catch (error) {
      // Token không hợp lệ => bỏ qua, không gắn user
      req.user = null;
    }
  } else {
    req.user = null;
  }

  next();
}

const authorize = (...roles) => {
  return async (req, res, next) => {
    try {
      if (!roles.includes(req.user.role)) {
        const error = new CustomError(
          "Bạn không có quyền truy cập",
          StatusCodes.FORBIDDEN
        );
        return next(error);
      }

      req.user = { ...req.user };
      next();
    } catch (error) {
      next(error);
    }
  };
};

export { authenticateToken, verifyToken, authorize, optionalAuth };
