import { useState } from "react";
import { toast } from "sonner";
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import {
  approveCourse,
  blockCourse,
  getCourseContent,
  rejectCourse,
  unblockCourse,
} from "@/lib/api/courseApi";
import { CourseDetailResponse } from "@/type/course";
import { showConfirm } from "@/utils/Notification";

export default function useCourseReviewPage({ id }: { id: number }) {
  const queryClient = useQueryClient();
  const [courseId, setCourseId] = useState<number | null>(null);
  const [mode, setMode] = useState<"block" | "reject" | null>(null);
  const { data: courseContent, isLoading: isLoadingCourseContent } =
    useQuery<CourseDetailResponse>({
      queryKey: ["admin-course-content", id],
      queryFn: () => getCourseContent(id),
      placeholderData: keepPreviousData,
      enabled: !!id,
    });

  const { mutate: approveCourseMutation, isPending: isApproving } = useMutation(
    {
      mutationFn: (courseId: number) => approveCourse(courseId),
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["admin-course-content", id],
        });
        clearCourseReason();
        toast.success("Duyệt khóa học thành công");
      },
    }
  );

  const { mutate: rejectCourseMutation, isPending: isRejecting } = useMutation({
    mutationFn: ({ courseId, reason }: { courseId: number; reason: string }) =>
      rejectCourse(courseId, reason),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["admin-course-content", id],
      });
      clearCourseReason();
      toast.success("Từ chối khóa học thành công");
    },
  });

  const { mutate: blockCourseMutation, isPending: isBlocking } = useMutation({
    mutationFn: ({ courseId, reason }: { courseId: number; reason: string }) =>
      blockCourse(courseId, reason),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["admin-course-content", id],
      });
      clearCourseReason();
      toast.success("Chặn khóa học thành công");
    },
  });

  const { mutate: unblockCourseMutation, isPending: isUnblocking } =
    useMutation({
      mutationFn: (courseId: number) => unblockCourse(courseId),
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["admin-course-content", id],
        });
        clearCourseReason();
        toast.success("Mở khóa khóa học thành công");
      },
    });

  const handleApproveCourse = () => {
    showConfirm({
      title: "Duyệt khóa học",
      message: "Bạn có chắc chắn muốn duyệt khóa học này không?",
    }).then((result) => {
      if (result.isConfirmed) {
        approveCourseMutation(Number(id));
      }
    });
  };

  const handleRejectCourse = (reason: string) => {
    rejectCourseMutation({ courseId: Number(id), reason });
  };

  const handleBlockCourse = (reason: string) => {
    blockCourseMutation({ courseId: Number(id), reason });
  };

  const handleUnBlockCourse = () => {
    showConfirm({
      title: "Mở khóa khóa học",
      message: "Bạn có chắc chắn muốn mở khóa khóa học này không?",
    }).then((result) => {
      if (result.isConfirmed) {
        unblockCourseMutation(Number(id));
      }
    });
  };

  const clearCourseReason = () => {
    setCourseId(null);
    setMode(null);
  };

  return {
    courseContent,
    isLoadingCourseContent,
    isApproving,
    isRejecting,
    isBlocking,
    isUnblocking,
    mode,
    setMode,
    courseId,
    setCourseId,
    handleApproveCourse,
    handleRejectCourse,
    handleBlockCourse,
    handleUnBlockCourse,
  };
}
