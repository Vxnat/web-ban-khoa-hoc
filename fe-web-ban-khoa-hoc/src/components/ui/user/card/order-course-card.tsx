import { Payment_Item } from "@/type/payment-item";
import { formatCurrency } from "@/utils/FormData";
import Image from "next/image";
import Link from "next/link";
import courseImg from "@/public/img/course.webp";

export default function OrderCourseCard({ item }: { item: Payment_Item }) {
  return (
    <div className="flex items-center gap-4">
      <Link href={`/courses/${item.course.slug}`}>
        <div className="relative w-20 h-16 rounded overflow-hidden">
          <Image
            src={item.course.thumbnail || courseImg}
            alt={item.course.title}
            fill
            className="object-cover"
          />
        </div>
      </Link>
      <div className="flex-1">
        <Link href={`/courses/${item.course.slug}`}>
          <p className="font-medium">{item.course.title}</p>
        </Link>
        <p className="text-sm text-gray-500">{formatCurrency(item.amount)}</p>
      </div>
    </div>
  );
}
