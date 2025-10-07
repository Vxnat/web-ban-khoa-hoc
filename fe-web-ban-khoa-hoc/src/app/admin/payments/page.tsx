"use client";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectContent,
} from "@/components/ui/select";
import { DatePickerInput } from "@/components/ui/date/DatePickerInput";
import PaymentStatus from "@/constants/payment-status";
import Pagination from "@/components/ui/pagination";
import PaymentDetailDialog from "@/components/ui/admin/dialog/payment-detail-dialog";
import PaymentCard from "@/components/ui/admin/card/payment-card";
import useAllPaymentPage from "@/hooks/payment/useAllPaymentPage";
import SkeletonPaymentCard from "@/components/ui/skeleton/admin/skeleton-payment-card";

export default function AdminPaymentsPage() {
  const {
    page,
    handlePageChange,
    filters,
    handleFilterChange,
    selectedPayment,
    setSelectedPayment,
    payments,
    isLoadingPayments,
  } = useAllPaymentPage();

  return (
    <div className="p-4 space-y-4">
      <h1 className="text-xl font-semibold">💳 Quản lý Thanh toán</h1>

      <div className="flex gap-4 flex-wrap items-center">
        <Input
          placeholder="🔍 Tìm theo id đơn hàng..."
          value={filters.keyword}
          onChange={(e) => handleFilterChange("keyword", e.target.value)}
          className="w-full md:w-[250px]"
        />
        <Select
          value={filters.status}
          onValueChange={(value) => handleFilterChange("status", value)}
        >
          <SelectTrigger className="w-full md:w-[180px]">
            <SelectValue placeholder="Trạng thái" />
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

        <div className="flex flex-col md:flex-row md:items-center gap-4 w-full md:w-[200px]">
          <DatePickerInput
            value={filters.startDate}
            onChange={(date) => handleFilterChange("startDate", date)}
            placeholder="Ngày bắt đầu"
          />

          <DatePickerInput
            value={filters.endDate}
            onChange={(date) => handleFilterChange("endDate", date)}
            placeholder="Ngày kết thúc"
          />
        </div>
      </div>

      <div className="space-y-4">
        {payments?.data.length == 0 ? (
          <p className="text-muted-foreground text-sm text-center">
            Danh sách trống
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {isLoadingPayments
              ? Array.from({ length: 3 }).map((_, i) => (
                  <SkeletonPaymentCard key={i} />
                ))
              : payments?.data.map((payment) => (
                  <PaymentCard
                    key={payment.id}
                    payment={payment}
                    setSelectedPayment={setSelectedPayment}
                  />
                ))}
          </div>
        )}
      </div>

      <Pagination
        currentPage={page}
        totalPages={payments?.totalPages || 1}
        onClick={handlePageChange}
      />

      {/* Dialog chi tiết thanh toán */}
      <PaymentDetailDialog
        selectedPayment={selectedPayment}
        setSelectedPayment={setSelectedPayment}
      />
    </div>
  );
}
