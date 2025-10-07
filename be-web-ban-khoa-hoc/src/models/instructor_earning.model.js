import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

const InstructorEarning = sequelize.define(
  "instructor_earning",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    instructor_id: {
      type: DataTypes.STRING,
      allowNull: false,
      references: {
        model: "users",
        key: "id",
      },
    },
    payment_item_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "payment_items",
        key: "id",
      },
    },
    platform_fee: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    net_amount: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    tableName: "instructor_earnings",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: false,
  }
);

export default InstructorEarning;
