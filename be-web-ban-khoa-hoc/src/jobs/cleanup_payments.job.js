import cron from "node-cron";
import Payment from "../models/payment.model.js";
import { Op } from "sequelize";

export function startCleanupPaymentsJob() {
  // Chạy mỗi 5 phút
  cron.schedule("*/5 * * * *", async () => {
    try {
      const [updatedCount] = await Payment.update(
        { status: "failed" },
        {
          where: {
            status: "pending",
            expired_at: {
              [Op.lt]: new Date(),
            },
          },
        }
      );

      if (updatedCount > 0) {
        console.log(`🧹 Dọn ${updatedCount} đơn thanh toán hết hạn.`);
      }
    } catch (error) {
      console.error("❌ Lỗi khi dọn đơn thanh toán:", error);
    }
  });

  console.log("✅ Đã khởi động job dọn đơn thanh toán mỗi 5 phút.");
}
