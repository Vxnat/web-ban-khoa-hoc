import { useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getMyCourseEnrollments } from "@/lib/api/courseEnrollmentApi";
import { CourseEnrollmentsResponse } from "@/type/course-enrollment";
import usePagination from "@/hooks/pagination/usePagination";
import { InstructorsResponse } from "@/type/instructor";
import { getMyInstructors } from "@/lib/api/instructorApi";
import useKeywordDebounce from "../keyword-debounce/useKeywordDebounce";

export default function useCourseEnrollmentTab() {
  const [filters, setFilters] = useState({
    keyword: "",
    instructor: "all",
    last_activity: "all",
    status: "all",
  });
  const { page, handlePageChange } = usePagination();

  const keywordDebounced = useKeywordDebounce(filters.keyword);

  const { data: enrolledCourses, isLoading: isLoadingEnrolledCourses } =
    useQuery<CourseEnrollmentsResponse>({
      queryKey: [
        "enrolled-courses",
        page,
        keywordDebounced,
        filters.instructor,
        filters.last_activity,
        filters.status,
      ],
      queryFn: () =>
        getMyCourseEnrollments({
          limit: 6,
          page,
          keyword: keywordDebounced,
          instructor: filters.instructor,
          last_activity: filters.last_activity,
          status: filters.status,
        }),
      placeholderData: keepPreviousData,
    });

  const { data: instructors, isLoading: isLoadingInstructors } =
    useQuery<InstructorsResponse>({
      queryKey: ["my-instructors"],
      queryFn: getMyInstructors,
      placeholderData: keepPreviousData,
    });

  const handleFiltersChange = (key: string, value: string) => {
    setFilters({
      ...filters,
      [key]: value,
    });
  };

  return {
    enrolledCourses,
    isLoadingEnrolledCourses,
    filters,
    handleFiltersChange,
    handlePageChange,
    page,
    instructors,
    isLoadingInstructors,
  };
}
