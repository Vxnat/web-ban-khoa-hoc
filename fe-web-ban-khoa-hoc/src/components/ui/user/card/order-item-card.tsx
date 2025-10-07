"use client";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import Image from "next/image";
import MomoImg from "@/public/img/momo.png";
import ZalopayImg from "@/public/img/zalopay.jpeg";
import OrderDetailDialog from "../dialog/order-detail-dialog";
import OrderAction from "../button-action/order-action";
import { Payment } from "@/type/payment";
import { formatCurrency } from "@/utils/FormData";
import OrderCourseCard from "./order-course-card";
import CountdownTimer from "../timer/countdown-timer";
import PaymentStatus from "@/constants/payment-status";
import getPaymentStatusColor from "@/utils/PaymentStatusColor";

export default function OrderItemCard({ order }: { order: Payment }) {
  return (
    <Card className="p-4 space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <p className="font-semibold">Mã đơn hàng: {order.id}</p>
          <p className="text-sm text-gray-500">Ngày: {order.created_at}</p>
        </div>
        <div className="flex flex-col items-center gap-2">
          <Badge
            className={`${getPaymentStatusColor(order.status)} text-white`}
          >
            {PaymentStatus.find((item) => item.value === order.status)?.label}
          </Badge>
          {order.status === "pending" && (
            <CountdownTimer expiryTime={order.expired_at} />
          )}
        </div>
      </div>

      {/* Danh sách khóa học */}
      <div className="space-y-2">
        {order.payment_items.slice(0, 2).map((item) => (
          <OrderCourseCard key={item.course.id} item={item} />
        ))}

        {order.payment_items.length > 2 && (
          <p className="text-sm text-gray-500 italic">
            ...và {order.payment_items.length - 2} khóa học khác
          </p>
        )}
      </div>

      {/* Footer */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mt-2">
        <div className="flex items-center gap-1 text-sm text-gray-600">
          Phương thức thanh toán:
          {
            <Image
              src={order.payment_method === "momo" ? MomoImg : ZalopayImg}
              width={40}
              height={40}
              alt={order.payment_method}
            />
          }
        </div>
        <div className="text-left md:text-right font-semibold">
          Tổng cộng: {formatCurrency(order.amount)}
        </div>
      </div>

      {/* Nút hành động nếu đang chờ */}
      {order.status === "pending" && <OrderAction order={order} />}

      {/* Nút xem chi tiết */}
      <div className="text-right">
        <OrderDetailDialog order={order} />
      </div>
    </Card>
  );
}
