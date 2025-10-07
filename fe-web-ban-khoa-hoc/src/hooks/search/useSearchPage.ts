import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import useAllCategories from "@/hooks/category/useAllCategories";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { searchCourse } from "@/lib/api/courseApi";
import usePagination from "@/hooks/pagination/usePagination";
import { SearchCourseResponse } from "@/type/course";

export default function useSearchPage() {
  const searchParams = useSearchParams();
  const [filters, setFilters] = useState({
    category: searchParams.get("category") || "all",
    sort: "newest",
    keyword: searchParams.get("keyword") || "",
    rating: "",
  });
  const { page, handlePageChange } = usePagination();

  // Get all categories
  const { categories: menu, isLoading: isLoadingMenu } = useAllCategories();

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prevFilters) => ({
      ...prevFilters,
      [key]: value,
    }));
    handlePageChange(1);
  };

  // Get search courses
  const { data: courses, isLoading: isLoadingCourses } =
    useQuery<SearchCourseResponse>({
      queryKey: ["search-courses", page, filters],
      queryFn: () =>
        searchCourse({
          limit: 6,
          page,
          keyword: filters.keyword,
          sort: filters.sort,
          rating: filters.rating,
          category: filters.category,
        }),
      placeholderData: keepPreviousData,
    });

  useEffect(() => {
    if (searchParams) {
      setFilters({
        ...filters,
        category: searchParams.get("category") || "all",
        keyword: searchParams.get("keyword") || "",
      });
    }
  }, [searchParams]);

  return {
    menu,
    isLoadingMenu,
    filters,
    handleFilterChange,
    courses,
    isLoadingCourses,
    page,
    handlePageChange,
  };
}
