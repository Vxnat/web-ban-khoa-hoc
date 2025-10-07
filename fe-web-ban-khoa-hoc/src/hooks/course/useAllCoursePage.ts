import { useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import usePagination from "@/hooks/pagination/usePagination";
import { getAllCourses } from "@/lib/api/courseApi";
import { AllCoursesResponse } from "@/type/course";
import useKeywordDebounce from "../keyword-debounce/useKeywordDebounce";

export default function useAllCoursePage() {
  const { page, handlePageChange } = usePagination();
  const [filters, setFilters] = useState<{
    status: string;
    keyword: string;
    time: string;
  }>({
    status: "all",
    keyword: "",
    time: "newest",
  });

  const keywordDebounce = useKeywordDebounce(filters.keyword);

  const handleFiltersChange = (key: string, value: string) => {
    setFilters({
      ...filters,
      [key]: value,
    });
    handlePageChange(1);
  };

  const { data: allCourses, isLoading: isLoadingAllCourses } =
    useQuery<AllCoursesResponse>({
      queryKey: [
        "all-courses",
        filters.status,
        filters.time,
        keywordDebounce,
        page,
      ],
      queryFn: () =>
        getAllCourses({
          status: filters.status,
          keyword: keywordDebounce,
          time: filters.time,
          page,
          limit: 8,
        }),
      placeholderData: keepPreviousData,
    });

  return {
    allCourses,
    isLoadingAllCourses,
    filters,
    handleFiltersChange,
    page,
    handlePageChange,
  };
}
