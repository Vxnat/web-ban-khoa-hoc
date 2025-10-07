import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createSection,
  deleteSection,
  updateOrderSection,
  updateSection,
} from "@/lib/api/courseSectionApi";
import { toast } from "sonner";

export default function useCourseSection({ id }: { id: number }) {
  const queryClient = useQueryClient();

  const createSectionMutation = useMutation({
    mutationFn: ({
      courseId,
      sectionName,
    }: {
      courseId: number;
      sectionName: string;
    }) => createSection(courseId, sectionName),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["my-course-content", id],
      });
      toast.success("Thêm chương thành công");
    },
  });

  const updateSectionMutation = useMutation({
    mutationFn: ({
      sectionId,
      sectionName,
    }: {
      sectionId: number;
      sectionName: string;
    }) => updateSection(sectionId, sectionName),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["my-course-content", id],
      });
      toast.success("Chỉnh sửa chương thành công");
    },
  });

  const updateOrderSectionMutation = useMutation({
    mutationFn: (data: any) => updateOrderSection(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["my-course-content", id],
      });
      toast.success("Sắp xếp chương thành công!");
    },
  });

  const deleteSectionMutation = useMutation({
    mutationFn: (sectionId: number) => deleteSection(sectionId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["my-course-content", id],
      });
      toast.success("Xóa chương thành công");
    },
  });

  return {
    createSectionMutation,
    updateSectionMutation,
    updateOrderSectionMutation,
    deleteSectionMutation,
  };
}
