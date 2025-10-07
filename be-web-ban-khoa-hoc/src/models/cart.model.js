import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

const Cart = sequelize.define(
  "cart",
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
    discount_code_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: "discount_codes",
        key: "id",
      },
    },
  },
  {
    tableName: "carts",
    timestamps: true,
    createdAt: "added_at",
    updatedAt: false,
  }
);

export default Cart;
