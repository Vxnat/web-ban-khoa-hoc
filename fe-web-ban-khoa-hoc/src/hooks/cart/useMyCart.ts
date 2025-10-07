import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getMyCart } from "@/lib/api/cartApi";
import { CartItemResponse } from "@/type/cart";

export default function useMyCart() {
  const { data: cartItems, isLoading } = useQuery<CartItemResponse>({
    queryKey: ["my-cart"],
    queryFn: getMyCart,
    placeholderData: keepPreviousData,
  });

  return {
    cartItems,
    isLoading,
  };
}
