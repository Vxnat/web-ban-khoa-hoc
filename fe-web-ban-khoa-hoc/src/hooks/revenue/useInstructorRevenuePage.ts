import { useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import {
  getMyRevenues,
  getMyRevenuesByCourse,
  getMyTotalRevenues,
} from "@/lib/api/paymentApi";
import {
  MyRevenuesResponse,
  PaymentStatusValue,
  TotalRevenuesResponse,
} from "@/type/payment";
import usePagination from "@/hooks/pagination/usePagination";
import useKeywordDebounce from "../keyword-debounce/useKeywordDebounce";

export default function useInstructorRevenuePage() {
  const { page, handlePageChange } = usePagination();
  const [filters, setFilters] = useState<{
    keyword: string;
    status: PaymentStatusValue | "all";
    time: "newest" | "oldest";
    startDate: Date | null;
    endDate: Date | null;
  }>({
    keyword: "",
    status: "all",
    time: "newest",
    startDate: null,
    endDate: null,
  });
  const keywordDebounced = useKeywordDebounce(filters.keyword);

  const handleFiltersChange = (key: string, value: string | Date | null) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const { data: totalRevenues, isLoading: isLoadingTotalRevenues } =
    useQuery<TotalRevenuesResponse>({
      queryKey: ["my-total-revenues", filters.startDate, filters.endDate],
      queryFn: () =>
        getMyTotalRevenues({
          startDate: filters.startDate ? filters.startDate.toISOString() : "",
          endDate: filters.endDate ? filters.endDate.toISOString() : "",
        }),
      placeholderData: keepPreviousData,
    });

  const { data: revenuesByCourse, isLoading: isLoadingRevenuesByCourse } =
    useQuery({
      queryKey: ["revenues-by-course", filters.startDate, filters.endDate],
      queryFn: () =>
        getMyRevenuesByCourse({
          startDate: filters.startDate ? filters.startDate.toISOString() : "",
          endDate: filters.endDate ? filters.endDate.toISOString() : "",
        }),
      placeholderData: keepPreviousData,
    });

  const { data: revenues, isLoading: isLoadingRevenues } =
    useQuery<MyRevenuesResponse>({
      queryKey: [
        "revenues",
        keywordDebounced,
        filters.startDate,
        filters.endDate,
        filters.status,
        filters.time,
        page,
      ],
      queryFn: () =>
        getMyRevenues({
          page,
          limit: 5,
          startDate: filters.startDate ? filters.startDate.toISOString() : "",
          endDate: filters.endDate ? filters.endDate.toISOString() : "",
          keyword: keywordDebounced,
          status: filters.status,
          time: filters.time,
        }),
      placeholderData: keepPreviousData,
    });

  return {
    revenues,
    isLoadingRevenues,
    revenuesByCourse,
    isLoadingRevenuesByCourse,
    totalRevenues,
    isLoadingTotalRevenues,
    page,
    handlePageChange,
    filters,
    handleFiltersChange,
  };
}
