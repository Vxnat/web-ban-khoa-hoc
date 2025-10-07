import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

const GlobalNotification = sequelize.define(
  "global_notification",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    content: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    target_role: {
      type: DataTypes.ENUM("all", "student", "instructor", "admin"),
      allowNull: false,
      defaultValue: "all",
    },
    is_important: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
  },
  {
    tableName: "global_notifications",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: false,
  }
);

export default GlobalNotification;
