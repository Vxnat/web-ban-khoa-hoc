import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

const PaymentItem = sequelize.define(
  "payment_item",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    payment_id: {
      type: DataTypes.STRING,
      allowNull: false,
      references: {
        model: "payment",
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
    amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    discount_code_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: "discount_code",
        key: "id",
      },
    },
  },
  {
    tableName: "payment_items",
    timestamps: false,
  }
);

export default PaymentItem;
