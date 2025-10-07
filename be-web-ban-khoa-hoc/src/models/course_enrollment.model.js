import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

const CourseEnrollment = sequelize.define(
  "course_enrollment",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    user_id: {
      type: DataTypes.STRING,
      allowNull: false,
      references: {
        model: "users",
        key: "id",
      },
    },
    course_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "courses",
        key: "id",
      },
    },
  },
  {
    tableName: "course_enrollments",
    timestamps: true,
    createdAt: "enrolled_at",
    updatedAt: false,
    indexes: [
      {
        unique: true,
        fields: ["user_id", "course_id"], // Không cho ghi danh 2 lần
      },
    ],
  }
);

export default CourseEnrollment;
