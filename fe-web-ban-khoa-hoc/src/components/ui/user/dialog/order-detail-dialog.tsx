"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import MomoImg from "@/public/img/momo.png";
import ZalopayImg from "@/public/img/zalopay.jpeg";
import OrderAction from "../button-action/order-action";
import { Payment } from "@/type/payment";
import { formatCurrency } from "@/utils/FormData";
import OrderCourseCard from "../card/order-course-card";
import PaymentStatus from "@/constants/payment-status";
import getPaymentStatusColor from "@/utils/PaymentStatusColor";

export default function OrderDetailDialog({ order }: { order: Payment }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          size="sm"
          className="text-sm bg-linear-to-r from-[#50C9C3] to-[#96DEDA] hover:opacity-80 hover:underline"
        >
          Xem chi tiết
        </Button>
      </DialogTrigger>

      <DialogContent
        className="w-full max-w-[95vw] sm:max-w-2xl rounded-lg px-4 py-6"
        aria-describedby={undefined}
      >
        <DialogHeader className="flex justify-between items-start">
          <DialogTitle className="text-xl font-bold">
            Chi tiết đơn hàng
          </DialogTitle>
          <DialogClose asChild></DialogClose>
        </DialogHeader>

        {/* Thông tin đơn hàng */}
        <div className="space-y-2 mt-2">
          <p className="text-sm">
            <span className="font-semibold">Mã đơn:</span> {order.id}
          </p>
          <p className="text-sm">
            <span className="font-semibold">Ngày đặt:</span> {order.created_at}
          </p>
          <p className="text-sm">
            <span className="font-semibold">Trạng thái:</span>{" "}
            <Badge
              className={`${getPaymentStatusColor(order.status)} text-white`}
            >
              {PaymentStatus.find((item) => item.value === order.status)?.label}
            </Badge>
          </p>
          <div className="flex items-center gap-1 text-sm text-gray-600">
            <span className="font-semibold">Phương thức thanh toán:</span>
            {
              <Image
                src={order.payment_method === "momo" ? MomoImg : ZalopayImg}
                width={40}
                height={40}
                alt={order.payment_method}
              />
            }
          </div>
        </div>

        {/* Danh sách khóa học */}
        <div className="mt-4">
          <h4 className="font-semibold mb-2">Khóa học đã mua:</h4>
          <ScrollArea className="pr-3">
            <div className="max-h-56 space-y-4">
              {order.payment_items.map((item) => (
                <OrderCourseCard key={item.id} item={item} />
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Tổng tiền */}
        <div className="mt-4 flex justify-between text-base font-semibold">
          <span>Tổng cộng:</span>
          <span>{formatCurrency(order.amount)}</span>
        </div>

        {/* Nếu trạng thái là pending */}
        {order.status === "pending" && <OrderAction order={order} />}
      </DialogContent>
    </Dialog>
  );
}
