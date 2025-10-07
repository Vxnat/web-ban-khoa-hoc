import Image from "next/image";
import courseImg from "@/public/img/course.webp";
import { CheckoutItem } from "@/type/checkout";
import { formatCurrency } from "@/utils/FormData";

export default function CheckoutItemCard({ item }: { item: CheckoutItem }) {
  return (
    <div className="flex items-center gap-4 border rounded-md p-4 bg-white">
      <div className="w-24 h-16 relative">
        <Image
          src={item.thumbnail || courseImg}
          alt={item.title}
          fill
          className="rounded object-cover"
        />
      </div>
      <div className="flex-1">
        <p className="font-medium text-sm line-clamp-2">{item.title}</p>
      </div>
      <div className="text-red-600 font-semibold text-sm">
        {formatCurrency(item.finalPrice)}
      </div>
    </div>
  );
}
