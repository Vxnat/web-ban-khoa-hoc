import useMyFavoriteCourses from "@/hooks/favorite-course/useMyFavoriteCourses";
import { useState } from "react";
import usePagination from "@/hooks/pagination/usePagination";
import useKeywordDebounce from "../keyword-debounce/useKeywordDebounce";

export default function useCourseFavoriteTab() {
  const [keyword, setKeyword] = useState("");
  const { page, handlePageChange } = usePagination();
  const keywordDebounced = useKeywordDebounce(keyword);

  // Get favorite courses
  const { favoriteCourses, isLoading: isLoadingFavoriteCourses } =
    useMyFavoriteCourses({
      limit: 6,
      page,
      keyword: keywordDebounced,
    });

  return {
    favoriteCourses,
    isLoadingFavoriteCourses,
    page,
    handlePageChange,
    keyword,
    setKeyword,
  };
}
