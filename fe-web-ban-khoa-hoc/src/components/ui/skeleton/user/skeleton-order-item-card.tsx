import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonOrderItemCard() {
  return (
    <Card className="p-4 space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <Skeleton className="h-4 w-40" /> {/* Mã đơn */}
          <Skeleton className="h-3 w-28" /> {/* Ngày */}
        </div>
        <div className="flex flex-col items-center gap-2">
          <Skeleton className="h-6 w-20 rounded-full" /> {/* Badge */}
          <Skeleton className="h-4 w-16" /> {/* Countdown */}
        </div>
      </div>

      {/* Danh sách khóa học */}
      <div className="space-y-2">
        <Skeleton className="h-16 w-full rounded-md" /> {/* Course 1 */}
        <Skeleton className="h-16 w-full rounded-md" /> {/* Course 2 */}
        <Skeleton className="h-3 w-40" /> {/* ... và n khóa học khác */}
      </div>

      {/* Footer */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mt-2">
        <div className="flex items-center gap-2">
          <Skeleton className="h-4 w-32" /> {/* Label */}
          <Skeleton className="h-8 w-8 rounded-md" /> {/* Icon PTTT */}
        </div>
        <Skeleton className="h-4 w-28" /> {/* Tổng cộng */}
      </div>

      {/* Nút hành động */}
      <div className="flex gap-2">
        <Skeleton className="h-8 w-24 rounded-md" />
        <Skeleton className="h-8 w-24 rounded-md" />
      </div>

      {/* Nút xem chi tiết */}
      <div className="text-right">
        <Skeleton className="h-6 w-20 ml-auto rounded-md" />
      </div>
    </Card>
  );
}
