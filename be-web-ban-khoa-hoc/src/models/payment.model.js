import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";
import { v4 as uuidv4 } from "uuid";

const Payment = sequelize.define(
  "payment",
  {
    id: {
      type: DataTypes.STRING,
      primaryKey: true,
    },
    user_id: {
      type: DataTypes.STRING,
      allowNull: false,
      references: {
        model: "users",
        key: "id",
      },
    },
    amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    payment_method: {
      type: DataTypes.ENUM("momo", "zalo_pay"),
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("pending", "success", "failed", "cancelled"),
      allowNull: false,
      defaultValue: "pending",
    },
    transaction_id: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    payment_url: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    payment_response_data: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    paid_at: {
      type: DataTypes.DATE,
      allowNull: true, // Có thể null nếu chưa thanh toán xong
    },
    expired_at: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    tableName: "payments",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  }
);

Payment.beforeCreate((p) => {
  if (!p.id) {
    const rawId = uuidv4().replace(/-/g, "").slice(0, 8); // bỏ dấu '-' và lấy 8 ký tự đầu
    p.id = rawId;
  }
});

export default Payment;
