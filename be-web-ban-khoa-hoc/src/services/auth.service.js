import CustomError from "../exception/CustomError.js";
import User from "../models/user.model.js";
import { auth, db } from "../config/firebase.js";
import { StatusCodes } from "http-status-codes";
import { sequelize } from "../config/db.js";

class AuthService {
  // [POST] /auth/third-party
  async loginWithThirdParty(userData) {
    const t = await sequelize.transaction();
    try {
      const { uid, email, name } = userData;
      const user = await User.findByPk(uid, { transaction: t });

      if (!user) {
        await User.create(
          {
            id: uid,
            name: name || email.split("@")[0],
            email: email,
          },
          { transaction: t }
        );

        // Gọi Firestore trước khi commit
        await this.setUserRoleToFirestore(uid);
      }

      await t.commit();
    } catch (error) {
      await t.rollback();
      throw error;
    }
  }

  // [POST] /auth/register
  async register(data) {
    try {
      // Kiểm tra email tồn tại trong Sequelize
      const user = await User.findOne({
        where: {
          email: data.email,
        },
      });

      if (user)
        throw new CustomError("Email đã tồn tại", StatusCodes.BAD_REQUEST);

      // Tạo người dùng trong Firebase
      const userRecord = await auth.createUser({
        email: data.email,
        password: data.password,
      });

      // Tạo người dùng trong DB
      await User.create({
        id: userRecord.uid,
        name: data.email.split("@")[0],
        email: data.email,
      });

      await this.setUserRoleToFirestore(userRecord.uid);
    } catch (error) {
      throw error;
    }
  }

  // Lưu role vào Firestore
  async setUserRoleToFirestore(uid, role = "student") {
    try {
      await db.doc(`users/${uid}`).set({
        role,
      });
    } catch (error) {
      throw error;
    }
  }
}

export default new AuthService();
