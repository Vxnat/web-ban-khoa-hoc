import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

const FavoriteCourse = sequelize.define(
  "favorite_course",
  {
    user_id: {
      type: DataTypes.STRING,
      allowNull: false,
      primaryKey: true,
      references: {
        model: "users",
        key: "id",
      },
    },
    course_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: "courses",
        key: "id",
      },
    },
  },
  {
    tableName: "favorite_courses",
    timestamps: true,
    createdAt: "favorited_at",
    updatedAt: false,
  }
);

export default FavoriteCourse;
