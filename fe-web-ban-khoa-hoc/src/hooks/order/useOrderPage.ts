import { useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getMyOrders } from "@/lib/api/paymentApi";
import usePagination from "@/hooks/pagination/usePagination";
import { PaymentsResponse, PaymentStatusValue } from "@/type/payment";
import useKeywordDebounce from "../keyword-debounce/useKeywordDebounce";

export default function useOrderPage() {
  const [filters, setFilters] = useState<{
    keyword: string;
    status: PaymentStatusValue | "all";
    time: "newest" | "oldest";
  }>({
    keyword: "",
    status: "all",
    time: "newest",
  });
  const { page, handlePageChange } = usePagination();
  const keywordDebounced = useKeywordDebounce(filters.keyword);

  const { data: orders, isLoading: isLoadingOrders } =
    useQuery<PaymentsResponse>({
      queryKey: [
        "orders",
        page,
        filters.status,
        filters.time,
        keywordDebounced,
      ],
      queryFn: () =>
        getMyOrders({
          limit: 3,
          page,
          keyword: keywordDebounced,
          status: filters.status,
          time: filters.time,
        }),
      placeholderData: keepPreviousData,
    });

  const handleFiltersChange = (key: string, value: string) => {
    setFilters({
      ...filters,
      [key]: value,
    });
  };

  return {
    orders,
    isLoadingOrders,
    page,
    handlePageChange,
    filters,
    handleFiltersChange,
  };
}
