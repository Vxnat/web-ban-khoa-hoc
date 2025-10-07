import {
  createFavoriteCourse,
  deleteFavoriteCourse,
} from "./../../lib/api/favoriteCourseApi";
import { showError } from "@/utils/Notification";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export default function useFavoriteCourse() {
  const queryClient = useQueryClient();

  const createFavoriteCourseMutation = useMutation({
    mutationFn: ({ id }: { id: number }) => createFavoriteCourse(id),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["favorite-courses"],
      });
      toast.success("Đã thêm vào danh sách yêu thích");
    },
  });

  const deleteFavoriteCourseMutation = useMutation({
    mutationFn: ({ id }: { id: number }) => deleteFavoriteCourse(id),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["favorite-courses"],
      });
      toast.success("Đã xoá khỏi danh sách yêu thích");
    },
  });

  const toggleFavorite = (
    isF: boolean,
    courseId: number,
    opts?: { onError?: () => void }
  ) => {
    isF
      ? deleteFavoriteCourseMutation.mutate(
          { id: courseId },
          {
            onError: () => {
              opts?.onError?.();
            },
          }
        )
      : createFavoriteCourseMutation.mutate(
          { id: courseId },
          {
            onError: () => {
              opts?.onError?.();
            },
          }
        );
  };

  return {
    toggleFavorite,
  };
}
