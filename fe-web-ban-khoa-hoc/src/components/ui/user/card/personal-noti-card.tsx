import { PersonalNotification } from "@/type/notification";
import {
  AlertTriangle,
  BellRing,
  Book,
  CreditCard,
  Clock,
  Settings,
} from "lucide-react";
import Image from "next/image";
import courseImg from "@/public/img/course.webp";
import Link from "next/link";

export default function PersonalNotiCard({
  item,
}: {
  item: PersonalNotification;
}) {
  function getIconByType(type: string) {
    switch (type) {
      case "course":
        return <Book size={18} className="text-blue-500" />;
      case "payment":
        return <CreditCard size={18} className="text-purple-500" />;
      case "reminder":
        return <Clock size={18} className="text-yellow-500" />;
      case "system":
        return <Settings size={18} className="text-gray-500" />;
      default:
        return <BellRing size={18} className="text-gray-400" />;
    }
  }
  return (
    <div className="flex gap-3 items-start bg-gray-50 border rounded-lg p-3 relative">
      <div className="mt-1">{getIconByType(item.type)}</div>
      <div className="flex-1">
        <p className="text-sm font-medium">{item.title}</p>
        <p className="text-xs text-gray-600 line-clamp-2">{item.content}</p>
        <p className="text-[11px] text-gray-400 mt-1">{item.created_at}</p>
        <Link href={`/courses/${item.course?.slug}`}>
          {item.course && (
            <div className="mt-2 w-20 h-12 relative">
              <Image
                src={item.course?.thumbnail || courseImg}
                alt="course"
                fill
                className="rounded object-cover"
              />
            </div>
          )}
        </Link>
      </div>

      {!item.is_read && (
        <span className="absolute top-2 right-2 w-2 h-2 bg-green-500 rounded-full"></span>
      )}
      {item.is_important && (
        <AlertTriangle
          size={14}
          className="absolute bottom-2 right-2 text-red-500"
        />
      )}
    </div>
  );
}
