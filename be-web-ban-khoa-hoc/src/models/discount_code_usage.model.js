import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

const DiscountCodeUsage = sequelize.define(
  "discount_code_usage",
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
    discount_code_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "discount_codes",
        key: "id",
      },
      primaryKey: true,
    },
  },
  {
    tableName: "discount_code_usages",
    timestamps: true,
    createdAt: "used_at",
    updatedAt: false,
  }
);

export default DiscountCodeUsage;
