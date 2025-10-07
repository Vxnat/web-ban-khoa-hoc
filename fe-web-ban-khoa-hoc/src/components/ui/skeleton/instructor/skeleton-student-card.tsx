import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonStudentCard() {
  return (
    <Card>
      <CardContent className="p-4 space-y-3">
        {/* Tên học viên */}
        <Skeleton className="h-5 w-40" />

        {/* Tiến độ học */}
        <div className="space-y-2">
          <Skeleton className="h-4 w-24" /> {/* label */}
          <Skeleton className="h-2 w-full rounded" /> {/* progress bar */}
          <div className="flex justify-end">
            <Skeleton className="h-3 w-8" /> {/* % */}
          </div>
        </div>

        {/* Đánh giá */}
        <div className="space-y-2">
          <Skeleton className="h-4 w-20" /> {/* label */}
          <Skeleton className="h-4 w-16" /> {/* ⭐ 4/5 */}
        </div>
      </CardContent>
    </Card>
  );
}
