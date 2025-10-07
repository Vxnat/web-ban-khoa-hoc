import { useState } from "react";
import { Payment, PaymentsResponse, PaymentStatusValue } from "@/type/payment";
import usePagination from "@/hooks/pagination/usePagination";
import { useQuery } from "@tanstack/react-query";
import { getAllPayments } from "@/lib/api/paymentApi";
import useKeywordDebounce from "../keyword-debounce/useKeywordDebounce";

export default function useAllPaymentPage() {
  const { page, handlePageChange } = usePagination();
  const [filters, setFilters] = useState<{
    status: PaymentStatusValue;
    startDate: Date | null;
    endDate: Date | null;
    keyword: string;
  }>({
    status: "all",
    startDate: null,
    endDate: null,
    keyword: "",
  });
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);
  const keywordDebounced = useKeywordDebounce(filters.keyword);

  const handleFilterChange = (key: string, value: any) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    handlePageChange(1);
  };

  const { data: payments, isLoading: isLoadingPayments } =
    useQuery<PaymentsResponse>({
      queryKey: [
        "payments",
        page,
        filters.status,
        filters.startDate,
        filters.endDate,
        keywordDebounced,
      ],
      queryFn: () =>
        getAllPayments({
          limit: 9,
          page,
          keyword: keywordDebounced,
          status: filters.status,
          startDate: filters.startDate ? filters.startDate.toISOString() : "",
          endDate: filters.endDate ? filters.endDate.toISOString() : "",
        }),
    });

  return {
    page,
    handlePageChange,
    filters,
    handleFilterChange,
    selectedPayment,
    setSelectedPayment,
    payments,
    isLoadingPayments,
  };
}
