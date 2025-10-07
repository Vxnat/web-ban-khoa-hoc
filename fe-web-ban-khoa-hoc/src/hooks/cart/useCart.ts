import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addToCart, removeFromCart } from "@/lib/api/cartApi";
import { showConfirm } from "@/utils/Notification";
import { toast } from "sonner";
import {
  handleCreateCartValidation,
  handleDeleteCartValidation,
} from "@/validation/cartValidation";

export default function useCart() {
  const queryClient = useQueryClient();

  const addToCartMutation = useMutation({
    mutationFn: ({ id, discount_id }: { id: number; discount_id?: number }) =>
      addToCart(id, discount_id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["my-cart"],
      });
      toast.success("Đã thêm vào giỏ hàng");
    },
  });

  const removeFromCartMutation = useMutation({
    mutationFn: ({ id }: { id: number }) => removeFromCart(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["my-cart"],
      });
      toast.success("Đã xóa khoá học khỏi giỏ hàng");
    },
  });

  const handleAddToCart = async (
    id: number,
    opts?: { onError?: () => void },
    discount_id?: number
  ) => {
    try {
      await handleCreateCartValidation({
        course_id: id,
        discount_code_id: discount_id,
      });
      addToCartMutation.mutate(
        { id, discount_id },
        {
          onError: (_) => {
            opts?.onError?.();
          },
        }
      );
    } catch (err: any) {
      if (err.name === "ZodError") {
        const error = err.issues[0];
        opts?.onError?.();
        toast.error(error.message);
      }
    }
  };

  const handleRemove = async (
    id: number,
    opts?: { onError?: () => void; onSuccess?: () => void }
  ) => {
    try {
      await handleDeleteCartValidation({ course_id: id });
      showConfirm({
        title: "Xoá khoá học",
        message: "Bạn có chắc muốn xoá khoá học này khỏi giỏ hàng?",
      }).then((result) => {
        if (result.isConfirmed) {
          removeFromCartMutation.mutate(
            { id },
            {
              onSuccess: () => opts?.onSuccess?.(),
              onError: () => {
                opts?.onError?.();
              },
            }
          );
        }
      });
    } catch (err: any) {
      if (err.name === "ZodError") {
        const error = err.issues[0];
        opts?.onError?.();
        toast.error(error.message);
      }
    }
  };

  return {
    handleRemove,
    handleAddToCart,
  };
}
