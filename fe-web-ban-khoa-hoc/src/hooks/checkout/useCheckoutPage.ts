import { useEffect, useMemo, useState } from "react";
import { CheckoutItem } from "@/type/checkout";
import { useRouter } from "next/navigation";
import { CartItem } from "@/type/cart";
import { useMutation } from "@tanstack/react-query";
import { CheckoutResponse } from "@/type/payment";
import { createOrder } from "@/lib/api/paymentApi";
import { handleCreatePaymmentValidation } from "@/validation/paymentValidation";
import { toast } from "sonner";

export default function useCheckoutPage() {
  const router = useRouter();
  const [paymentMethod, setPaymentMethod] = useState("momo");
  const [checkoutItems, setCheckoutItems] = useState<CheckoutItem[]>([]);

  const { mutate: handleCreatePayment, isPending } = useMutation<any>({
    mutationFn: async () => await handleCreateOrder(),
    onSuccess: (data: CheckoutResponse) => {
      if (data.payment_url) {
        localStorage.removeItem("checkoutItems");
        window.location.href = data.payment_url;
      }
    },
    onError: () => {
      toast.error("Tạo đơn hàng thất bại!");
    },
  });

  const handleCreateOrder = async () => {
    try {
      const data = {
        cart_ids: checkoutItems.map((item) => item.id),
        payment_method: paymentMethod,
      };
      await handleCreatePaymmentValidation(data);
      return await createOrder(data);
    } catch (err: any) {
      if (err.name === "ZodError") {
        const error = err.issues[0];
        throw error;
      }
    }
  };

  // Get checkoutItems from localStorage
  useEffect(() => {
    const storedCheckoutItems = localStorage.getItem("checkoutItems");
    if (!storedCheckoutItems) return router.push("/");

    const parsedCheckoutItems: CartItem[] = JSON.parse(storedCheckoutItems);
    setCheckoutItems(
      parsedCheckoutItems.map((item) => {
        const basePrice =
          item.course.discounted_price ?? item.course.original_price;
        const finalPrice = item.discount_code
          ? Math.max(0, basePrice - item.discount_code.value)
          : basePrice;
        return {
          id: item.id,
          title: item.course.title,
          thumbnail: item.course.thumbnail,
          finalPrice: finalPrice,
        };
      })
    );

    // return () => localStorage.removeItem("checkoutItems");
  }, []);

  const totalPrice = useMemo(() => {
    return checkoutItems?.reduce(
      (sum, item) => sum + Number(item.finalPrice),
      0
    );
  }, [checkoutItems]);

  return {
    paymentMethod,
    setPaymentMethod,
    checkoutItems,
    setCheckoutItems,
    handleCreatePayment,
    isPending,
    totalPrice,
  };
}
