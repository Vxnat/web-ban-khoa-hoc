import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

const UserNotificationRead = sequelize.define(
  "user_notification_read",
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
    notification_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "global_notifications",
        key: "id",
      },
    },
  },
  {
    tableName: "global_notifications_read",
    timestamps: true,
    createdAt: "read_at",
    updatedAt: false,
  }
);

export default UserNotificationRead;
