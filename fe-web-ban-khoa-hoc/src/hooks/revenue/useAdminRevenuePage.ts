import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  getTopCourses,
  getTopInstructors,
  getTotalRevenues,
} from "@/lib/api/paymentApi";
import {
  TopCoursesResponse,
  TopInstructorsResponse,
  TotalRevenuesResponse,
} from "@/type/payment";

export default function useAdminRevenuePage() {
  const [filter, setFilter] = useState<{
    startDate: Date | null;
    endDate: Date | null;
  }>({
    startDate: null,
    endDate: null,
  });

  const COLORS = ["#8884d8", "#82ca9d", "#ffc658"];

  const { data: totalRevenues, isLoading: isLoadingTotalRevenues } =
    useQuery<TotalRevenuesResponse>({
      queryKey: ["total-revenues", filter.startDate, filter.endDate],
      queryFn: () =>
        getTotalRevenues({
          startDate: filter.startDate ? filter.startDate.toISOString() : "",
          endDate: filter.endDate ? filter.endDate.toISOString() : "",
        }),
    });

  const { data: topInstructors, isLoading: isLoadingTopInstructors } =
    useQuery<TopInstructorsResponse>({
      queryKey: ["top-instructors", filter.startDate, filter.endDate],
      queryFn: () =>
        getTopInstructors({
          startDate: filter.startDate ? filter.startDate.toISOString() : "",
          endDate: filter.endDate ? filter.endDate.toISOString() : "",
        }),
    });

  const { data: topCourses, isLoading: isLoadingTopCourses } =
    useQuery<TopCoursesResponse>({
      queryKey: ["top-courses", filter.startDate, filter.endDate],
      queryFn: () =>
        getTopCourses({
          startDate: filter.startDate ? filter.startDate.toISOString() : "",
          endDate: filter.endDate ? filter.endDate.toISOString() : "",
        }),
    });

  const handleFilterChange = (key: string, value: any) => {
    setFilter((prev) => ({ ...prev, [key]: value }));
  };

  return {
    filter,
    handleFilterChange,
    totalRevenues,
    isLoadingTotalRevenues,
    topInstructors,
    isLoadingTopInstructors,
    topCourses,
    isLoadingTopCourses,
    COLORS,
  };
}
