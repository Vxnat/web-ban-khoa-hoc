import { GlobalNotification } from "@/type/notification";
import { AlertTriangle, BellRing } from "lucide-react";

export default function GeneralNotiCard({
  item,
}: {
  item: GlobalNotification;
}) {
  return (
    <div
      key={item.id}
      className="flex gap-3 items-start bg-gray-50 border rounded-lg p-3 relative"
    >
      <div className="mt-1">
        <BellRing size={18} className="text-yellow-400" fill="currentColor" />
      </div>
      <div className="flex-1">
        <p className="text-sm font-medium">{item.title}</p>
        <p className="text-xs text-gray-600">{item.content}</p>
        <p className="text-[11px] text-gray-400 mt-1">{item.created_at}</p>
      </div>

      {!item.is_read && (
        <span className="absolute top-2 right-2 w-2 h-2 bg-green-500 rounded-full"></span>
      )}
      {Boolean(item.is_important) && (
        <AlertTriangle
          size={14}
          className="absolute bottom-2 right-2 text-red-500"
        />
      )}
    </div>
  );
}
