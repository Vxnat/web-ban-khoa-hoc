import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

const CourseProgress = sequelize.define(
  "course_progress",
  {
    user_id: {
      type: DataTypes.STRING,
      allowNull: false,
      references: {
        model: "users",
        key: "id",
      },
      primaryKey: true,
    },
    course_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "courses",
        key: "id",
      },
      primaryKey: true,
    },
    completed_percent: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    is_completed: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: false,
    },
    last_activity: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    tableName: "course_progress",
    timestamps: false,
  }
);
export default CourseProgress;
