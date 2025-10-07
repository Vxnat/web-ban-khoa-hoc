import { useMemo, useState } from "react";
import useCart from "@/hooks/cart/useCart";
import useMyCart from "@/hooks/cart/useMyCart";
import { useRouter } from "next/navigation";

export default function useCartPage() {
  const router = useRouter();
  const { cartItems, isLoading } = useMyCart();
  const { handleRemove } = useCart();
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const isAllSelected =
    !!cartItems?.data.length && selectedIds.length === cartItems.data.length;

  const toggleSelectAll = (checked: boolean) => {
    setSelectedIds(
      checked && cartItems?.data ? cartItems.data.map((c) => c.id) : []
    );
  };

  const toggleSelectItem = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleCheckout = () => {
    localStorage.setItem(
      "checkoutItems",
      JSON.stringify(
        cartItems?.data.filter((item) => selectedIds.includes(item.id))
      )
    );
    router.push("/checkout");
  };

  const total = useMemo(() => {
    return cartItems?.data
      ?.filter((item) => selectedIds.includes(item.id))
      ?.reduce((sum, item) => {
        const basePrice =
          item.course.discounted_price ?? item.course.original_price;
        const finalPrice = item.discount_code
          ? Math.max(0, basePrice - item.discount_code.value)
          : basePrice;

        return sum + Number(finalPrice);
      }, 0);
  }, [selectedIds, cartItems?.data]);

  return {
    cartItems,
    isLoading,
    selectedIds,
    isAllSelected,
    toggleSelectAll,
    toggleSelectItem,
    handleCheckout,
    handleRemove,
    total,
  };
}
