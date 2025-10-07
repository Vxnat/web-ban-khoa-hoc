"use client";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import CartItemCard from "@/components/ui/user/card/cart-item-card";
import { withAuth } from "@/components/hoc/withAuth";
import { formatCurrency } from "@/utils/FormData";
import { Toaster } from "sonner";
import useCartPage from "@/hooks/cart/useCartPage";
import CountUp from "react-countup";
import SkeletonCartCard from "@/components/ui/skeleton/user/skeleton-cart-card";
import { motion } from "framer-motion";

function CartPage() {
  const {
    cartItems,
    isLoading,
    selectedIds,
    isAllSelected,
    toggleSelectAll,
    toggleSelectItem,
    handleCheckout,
    handleRemove,
    total,
  } = useCartPage();

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 gap-8">
      <Toaster position="top-right" />
      <span>
        <Link href="/" className="text-green-600 text-sm">
          ← Tiếp tục mua hàng
        </Link>

        <div className="my-4">
          <span className="flex items-center gap-2">
            <Checkbox
              checked={isAllSelected}
              onCheckedChange={(checked) => toggleSelectAll(!!checked)}
              id="check-all"
              className="cursor-pointer data-[state=checked]:bg-[#2BC0E4] data-[state=checked]:border-[#2BC0E4] data-[state=checked]:text-white"
            />
            <Label
              htmlFor="check-all"
              className="cursor-pointer text-[#038bad]"
            >
              Chọn tất cả
            </Label>
          </span>
        </div>
      </span>
      {/* Left Section */}
      <span className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="flex-1/2 lg:col-span-2 space-y-4">
          <ScrollArea className="border rounded-md">
            <div className="max-h-[400px] p-4 space-y-4">
              {isLoading
                ? Array.from({ length: 3 }).map((_, i) => (
                    <SkeletonCartCard key={i} />
                  ))
                : cartItems?.data.map((item) => (
                    <motion.div
                      key={item.id}
                      whileHover={{ scale: 1.02 }}
                      transition={{
                        type: "spring",
                        stiffness: 240,
                        damping: 14,
                      }}
                    >
                      <CartItemCard
                        item={item}
                        checked={selectedIds.includes(item.id)}
                        toggleSelectItem={toggleSelectItem}
                        handleRemove={handleRemove}
                      />
                    </motion.div>
                  ))}

              {cartItems?.data.length === 0 && (
                <p className="text-gray-500 text-sm text-center py-10">
                  Giỏ hàng của bạn đang trống.
                </p>
              )}
            </div>
          </ScrollArea>
        </div>

        {/* Right Section - Order Summary */}
        <div className="bg-white p-6 rounded-md border shadow-sm h-fit space-y-4">
          <h3 className="font-semibold text-lg">Thông tin đơn hàng</h3>
          <div className="flex justify-between text-sm">
            <span>Tạm tính ({selectedIds.length} sản phẩm)</span>
            <span>{formatCurrency(total ?? 0)}</span>
          </div>
          <div className="flex justify-between text-base font-semibold border-t pt-4">
            <span>Tổng cộng</span>
            <span className="text-[#038bad]">
              <CountUp
                end={total ?? 0}
                duration={1}
                formattingFn={(value) => formatCurrency(value)}
              />
            </span>
          </div>
          <Button
            className="w-full bg-linear-to-r from-[#2BC0E4]  to-[#93F9B9] hover:opacity-80"
            onClick={handleCheckout}
            disabled={selectedIds.length === 0}
          >
            Thanh toán
          </Button>
        </div>
      </span>
    </div>
  );
}

export default withAuth(CartPage);
