"use client";

import React from "react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import OrderItemCard from "@/components/ui/user/card/order-item-card";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import Pagination from "@/components/ui/pagination";
import { withAuth } from "@/components/hoc/withAuth";
import PaymentStatus from "@/constants/payment-status";
import useOrderPage from "@/hooks/order/useOrderPage";
import SkeletonOrderItemCard from "@/components/ui/skeleton/user/skeleton-order-item-card";

function OrderPage() {
  const router = useRouter();
  const {
    orders,
    isLoadingOrders,
    page,
    handlePageChange,
    filters,
    handleFiltersChange,
  } = useOrderPage();

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      {/* Tiêu đề */}
      <h2 className="text-2xl font-bold">Lịch sử đơn hàng</h2>

      {/* Bộ lọc */}
      <div className="flex flex-col md:flex-row items-center gap-4">
        <Input
          placeholder="Tìm theo mã đơn hàng..."
          className="w-full md:w-1/3"
          value={filters.keyword}
          onChange={(e) => handleFiltersChange("keyword", e.target.value)}
        />

        <Select
          value={filters.time}
          onValueChange={(val) => handleFiltersChange("time", val)}
        >
          <SelectTrigger className="w-full md:w-1/4">
            <SelectValue placeholder="Sắp xếp theo thời gian" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Mới nhất</SelectItem>
            <SelectItem value="oldest">Cũ nhất</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={filters.status}
          onValueChange={(val) => handleFiltersChange("status", val)}
        >
          <SelectTrigger className="w-full md:w-1/4">
            <SelectValue placeholder="Lọc theo trạng thái" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tất cả</SelectItem>
            {PaymentStatus.map((status) => (
              <SelectItem key={status.value} value={status.value}>
                {status.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Danh sách đơn hàng */}
      <React.Fragment>
        <div className="space-y-6">
          {isLoadingOrders ? (
            Array.from({ length: 3 }).map((_, i) => (
              <SkeletonOrderItemCard key={i} />
            ))
          ) : orders?.data && orders?.data.length > 0 ? (
            orders?.data?.map((order) => (
              <OrderItemCard key={order.id} order={order} />
            ))
          ) : (
            <div className="text-center text-gray-500">
              <p>Không tìm thấy đơn hàng.</p>
              <Button
                variant={"link"}
                className="text-green-500"
                onClick={() => router.push("/")}
              >
                Mua sắm ngay nào
              </Button>
            </div>
          )}
        </div>

        <Pagination
          currentPage={page}
          totalPages={orders?.totalPages || 1}
          onClick={handlePageChange}
        />
      </React.Fragment>
    </div>
  );
}

export default withAuth(OrderPage);
