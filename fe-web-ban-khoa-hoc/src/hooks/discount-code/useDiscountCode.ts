import { toast } from "sonner";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createDiscountCode,
  deleteDiscountCode,
  updateDiscountCode,
} from "@/lib/api/discountCodeApi";
import { DiscountCodeForm } from "@/type/discount-code";

export default function useDiscountCode({
  page,
  keywordDebounced,
  selectedCourseId,
}: {
  page: number;
  keywordDebounced: string;
  selectedCourseId: number | null;
}) {
  const queryClient = useQueryClient();

  // Create Discount
  const createDiscountCodeMutation = useMutation({
    mutationFn: (data: DiscountCodeForm) => createDiscountCode(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [
          "my-discount-codes",
          page,
          keywordDebounced,
          selectedCourseId,
        ],
      });
      toast.success("Tạo mã giảm giá thành công!");
    },
  });

  const updateDiscountCodeMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: any }) =>
      updateDiscountCode(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [
          "my-discount-codes",
          page,
          keywordDebounced,
          selectedCourseId,
        ],
      });
      toast.success("Cập nhật mã giảm giá thành công!");
    },
  });

  const deleteDiscountCodeMutation = useMutation({
    mutationFn: (id: number) => deleteDiscountCode(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [
          "my-discount-codes",
          page,
          keywordDebounced,
          selectedCourseId,
        ],
      });
      toast.success("Xóa mã giảm giá thành công!");
    },
  });

  // Toggle Status
  const toggleStatusMutation = useMutation({
    mutationFn: ({ id, is_active }: { id: number; is_active: boolean }) =>
      updateDiscountCode(id, { is_active }),
    onMutate: async (variables) => {
      await queryClient.cancelQueries();

      queryClient.setQueryData<any>(
        ["my-discount-codes", page, keywordDebounced, selectedCourseId],
        (old: any) =>
          old
            ? {
                ...old,
                data: old.data.map((c: DiscountCodeForm) =>
                  c.id === variables.id
                    ? { ...c, is_active: variables.is_active }
                    : c
                ),
              }
            : old
      );

      return { ...variables };
    },

    onError: (err: any, _vars, context) => {
      if (!context) return;

      queryClient.setQueryData<any>(
        ["my-discount-codes", page, keywordDebounced, selectedCourseId],
        (old: any) =>
          old
            ? {
                ...old,
                data: old.data.map((c: DiscountCodeForm) =>
                  c.id === context.id
                    ? { ...c, is_active: !context.is_active }
                    : c
                ),
              }
            : old
      );
    },

    onSuccess: (data, _vars, context) => {
      if (!context) return;

      queryClient.setQueryData<any>(
        ["my-discount-codes", page, keywordDebounced, selectedCourseId],
        (old: any) =>
          old
            ? {
                ...old,
                data: old.data.map((c: DiscountCodeForm) =>
                  c.id === context.id
                    ? { ...c, is_active: context.is_active }
                    : c
                ),
              }
            : old
      );
    },
  });

  return {
    createDiscountCodeMutation,
    updateDiscountCodeMutation,
    deleteDiscountCodeMutation,
    toggleStatusMutation,
  };
}
