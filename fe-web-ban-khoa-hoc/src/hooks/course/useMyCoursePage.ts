import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteCourse, getMyCourses, pendingCourse } from "@/lib/api/courseApi";
import usePagination from "@/hooks/pagination/usePagination";
import { MyCourseResponse } from "@/type/course";
import useKeywordDebounce from "../keyword-debounce/useKeywordDebounce";
import { toast } from "sonner";
import { showConfirm } from "@/utils/Notification";

export default function useMyCoursePage() {
  const queryClient = useQueryClient();
  const { page, handlePageChange } = usePagination();
  const [filters, setFilters] = useState({
    keyword: "",
    studentSort: "desc",
    status: "all",
  });

  const keywordDebounced = useKeywordDebounce(filters.keyword);

  // Get my courses
  const { data: myCourses, isLoading: isLoadingMyCourses } =
    useQuery<MyCourseResponse>({
      queryKey: [
        "instructor-courses",
        page,
        keywordDebounced,
        filters.studentSort,
        filters.status,
      ],
      queryFn: () =>
        getMyCourses({
          limit: 8,
          page,
          keyword: keywordDebounced,
          studentSort: filters.studentSort,
          status: filters.status,
        }),
    });

  const { mutate: pendingCourseMutation, isPending: isPendingCourse } =
    useMutation({
      mutationFn: (courseId: number) => pendingCourse(courseId),
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: [
            "instructor-courses",
            page,
            keywordDebounced,
            filters.studentSort,
            filters.status,
          ],
        });
        toast.success("Khóa học đã được đưa vào chờ duyệt!");
      },
    });

  const { mutate: deleteCourseMutation, isPending: isDeleting } = useMutation({
    mutationFn: (courseId: number) => deleteCourse(courseId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [
          "instructor-courses",
          page,
          keywordDebounced,
          filters.studentSort,
          filters.status,
        ],
      });
      toast.success("Xóa khóa học thành công!");
    },
  });

  const handlePendingCourse = (courseId: number) => {
    showConfirm({
      title: "Xét duyệt",
      message: "Bạn có chắc chắn muốn đưa khóa học này vào chờ duyệt?",
    }).then((result) => {
      if (result.isConfirmed) {
        pendingCourseMutation(courseId);
      }
    });
  };

  const handleDeleteCourse = (courseId: number) => {
    showConfirm({
      title: "Xóa khóa học",
      message: "Bạn có chắc chắn muốn xóa khóa học này?",
    }).then((result) => {
      if (result.isConfirmed) {
        deleteCourseMutation(courseId);
      }
    });
  };

  // Handle filters
  const handleFiltersChange = (key: string, value: string) => {
    setFilters({
      ...filters,
      [key]: value,
    });
  };

  return {
    myCourses,
    isLoadingMyCourses,
    page,
    handlePageChange,
    filters,
    handleFiltersChange,
    isPendingCourse,
    handlePendingCourse,
    isDeleting,
    handleDeleteCourse,
  };
}
