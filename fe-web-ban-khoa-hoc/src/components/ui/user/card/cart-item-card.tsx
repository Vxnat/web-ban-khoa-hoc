import Image from "next/image";
import courseImg from "@/public/img/course.webp";
import { Trash2 } from "lucide-react";
import { Checkbox } from "../../checkbox";
import { CartItem } from "@/type/cart";
import { Button } from "../../button";
import Link from "next/link";
import { formatCurrency } from "@/utils/FormData";
import React from "react";
import { Badge } from "../../badge";

export default function CartItemCard({
  item,
  checked,
  toggleSelectItem,
  handleRemove,
}: {
  item: CartItem;
  checked: boolean;
  toggleSelectItem: (id: number) => void;
  handleRemove: (id: number) => void;
}) {
  const original = item.course.original_price;
  const discounted = item.course.discounted_price;
  const basePrice = discounted ? Number(discounted) : Number(original);

  const hasCoupon = !!item.discount_code;
  const couponValue = hasCoupon ? item.discount_code!.value : 0;

  // Giá cuối = giá đã giảm của khóa học - giá trị mã (chặn âm)
  const finalPrice = hasCoupon
    ? Math.max(0, basePrice - couponValue)
    : basePrice;
  return (
    <div className="relative md:static flex flex-wrap items-center gap-4 border p-3 rounded-md bg-white">
      <Checkbox
        checked={checked}
        onCheckedChange={() => toggleSelectItem(item.id)}
        className="cursor-pointer data-[state=checked]:bg-[#2BC0E4] data-[state=checked]:border-[#2BC0E4] data-[state=checked]:text-white"
      />

      <div
        className="w-24 h-16 relative cursor-pointer"
        onClick={() => toggleSelectItem(item.id)}
      >
        <Image
          src={item.course.thumbnail || courseImg}
          alt={item.course.title}
          fill
          className="object-cover rounded"
        />
      </div>

      <div className="flex-1">
        <Link
          href={`/courses/${item.course.slug}`}
          className="font-medium text-sm line-clamp-2"
        >
          {item.course.title}
        </Link>

        {/* Price display */}
        <div className="text-sm mt-1 flex items-center gap-2">
          {hasCoupon ? (
            // Có mã: chỉ hiện giá final + tag số tiền giảm
            <>
              <span className="line-through text-gray-400">
                {formatCurrency(original)}
              </span>
              <span className="text-red-600 font-semibold">
                {formatCurrency(finalPrice)}
              </span>
              <Badge
                className="text-xs bg-linear-to-r from-[#52dbd4] via-[#64cec7] to-[#7bc6cc] border-0 rounded-sm"
                title="Đã áp dụng mã giảm giá"
              >
                -{formatCurrency(couponValue)}
              </Badge>
            </>
          ) : !discounted ? (
            // Không có mã: hiện 2 giá (nếu có giảm) hoặc 1 giá
            <>
              <span className="text-red-600 font-semibold">
                {formatCurrency(finalPrice)}
              </span>
            </>
          ) : (
            <>
              <span className="line-through text-gray-400">
                {formatCurrency(original)}
              </span>
              <span className="text-red-600 font-semibold">
                {formatCurrency(finalPrice)}
              </span>
            </>
          )}
        </div>
      </div>

      <div className="absolute md:static right-0 bottom-0">
        <Button
          size="icon"
          variant="ghost"
          onClick={() => handleRemove(item.course.id)}
        >
          <Trash2 className="w-5 h-5 text-red-500" />
        </Button>
      </div>
    </div>
  );
}
