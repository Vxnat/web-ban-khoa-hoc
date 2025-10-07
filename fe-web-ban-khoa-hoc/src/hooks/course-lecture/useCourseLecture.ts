import {
  createLecture,
  deleteLecture,
  updateLecture,
  updateOrderLecture,
} from "@/lib/api/courseLectureApi";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export default function useCourseLecture({ id }: { id: number }) {
  const queryClient = useQueryClient();

  const createLectureMutation = useMutation({
    mutationFn: (data: any) => createLecture(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["my-course-content", id],
      });
      toast.success("Thêm bài giảng thành công");
    },
  });

  const updateLectureMutation = useMutation({
    mutationFn: ({ lectureId, data }: { lectureId: number; data: any }) =>
      updateLecture(lectureId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["my-course-content", id],
      });
      toast.success("Cập nhật bài giảng thành công!");
    },
  });

  const updateOrderLectureMutation = useMutation({
    mutationFn: (data: any) => {
      return updateOrderLecture(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["my-course-content", id],
      });
      toast.success("Sắp xếp bài giảng thành công!");
    },
  });

  const deleteLectureMutation = useMutation({
    mutationFn: (lectureId: number) => deleteLecture(lectureId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["my-course-content", id],
      });
      toast.success("Xóa bài giảng thành công!");
    },
  });

  return {
    createLectureMutation,
    updateLectureMutation,
    updateOrderLectureMutation,
    deleteLectureMutation,
  };
}
