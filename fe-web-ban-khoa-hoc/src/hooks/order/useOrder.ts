import { useMutation, useQueryClient } from "@tanstack/react-query";
import { cancelOrder } from "@/lib/api/paymentApi";
import { Payment } from "@/type/payment";
import { showConfirm, showWarning } from "@/utils/Notification";
export default function useOrder() {
  const queryClient = useQueryClient();
  const { mutate: cancelOrderMutation, isPending: isCancelPending } =
    useMutation({
      mutationFn: ({ id }: { id: string }) => cancelOrder(id),
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["orders"],
        });
      },
    });

  const handleCheckout = (order: Payment) => {
    const now = Date.now();
    const expTime = 15 * 60 * 1000;
    if (new Date(order.expired_at).getTime() > now - expTime) {
      window.location.href = order.payment_url;
    } else {
      return showWarning({
        title: "Thông báo",
        message: "Đơn hàng đã quá thời hạn",
      });
    }
  };

  const handleCancel = (id: string) => {
    showConfirm({
      title: "Xác nhận hủy đơn hàng",
      message: "Bạn có chắc chắn không ?",
    }).then((result) => {
      if (result.isConfirmed) {
        cancelOrderMutation({ id });
      }
    });
  };

  return {
    handleCheckout,
    handleCancel,
    isCancelPending,
  };
}
