import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useCallback, useEffect, useState } from "react";
import usePagination from "@/hooks/pagination/usePagination";
import { getStudentsByCourseId } from "@/lib/api/instructorApi";
import { debounce } from "lodash";
import useKeywordDebounce from "../keyword-debounce/useKeywordDebounce";

export default function useStudentPage() {
  const { page, handlePageChange } = usePagination();
  const [keyword, setKeyword] = useState<string>("");
  const keywordDebounced = useKeywordDebounce(keyword);
  const [selectedCourseId, setSelectedCourseId] = useState<number | null>(null);

  const { data: students, isLoading: isLoadingStudents } =
    useQuery<StudentResponse>({
      queryKey: ["students", selectedCourseId, keywordDebounced, page],
      queryFn: () =>
        getStudentsByCourseId({
          courseId: selectedCourseId ?? 0,
          keyword: keywordDebounced,
          limit: 6,
          page,
        }),
      enabled: !!selectedCourseId,
      placeholderData: keepPreviousData,
    });

  return {
    students,
    isLoadingStudents,
    page,
    handlePageChange,
    keyword,
    setKeyword,
    selectedCourseId,
    setSelectedCourseId,
  };
}
