import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

const LectureProgress = sequelize.define(
  "lecture_progress",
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
    lecture_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "course_lectures",
        key: "id",
      },
    },
    watched_duration: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    is_completed: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
  },
  {
    tableName: "lecture_progress",
    timestamps: true,
    createdAt: false,
    updatedAt: "last_watched_at",
  }
);

export default LectureProgress;
