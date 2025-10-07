import { keepPreviousData, useQuery } from "@tanstack/react-query";
import usePagination from "@/hooks/pagination/usePagination";
import { CourseInstructorResponse } from "@/type/course";
import {
  getInstructorCourses,
  getInstructorInfo,
} from "@/lib/api/instructorApi";
import { InstructorRespone } from "@/type/instructor";

export default function useTeacherPage({ id }: { id: string }) {
  const { page, handlePageChange } = usePagination();
  const coursesPerPage = 7;

  const { data: instructor, isLoading: isLoadingInstructor } =
    useQuery<InstructorRespone>({
      queryKey: ["instructor", id],
      queryFn: () => getInstructorInfo(id),
    });

  const { data: courses, isLoading: isLoadingCourses } =
    useQuery<CourseInstructorResponse>({
      queryKey: ["courses-instructor", id, page],
      queryFn: () =>
        getInstructorCourses({
          instructorId: id,
          limit: coursesPerPage,
          page,
        }),
      placeholderData: keepPreviousData,
    });

  return {
    instructor,
    isLoadingInstructor,
    courses,
    isLoadingCourses,
    page,
    handlePageChange,
  };
}
