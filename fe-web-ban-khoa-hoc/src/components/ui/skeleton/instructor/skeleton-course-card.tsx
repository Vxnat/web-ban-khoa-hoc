import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonCourseCard() {
  return (
    <Card className="rounded-xl shadow shadow-blue-200 overflow-hidden px-4">
      {/* Thumbnail */}
      <div className="relative w-full aspect-video">
        <Skeleton className="w-full h-full rounded-md" />
      </div>

      <CardContent className="p-0 space-y-2 mt-2">
        {/* Tiêu đề + status */}
        <div className="flex justify-between items-center flex-wrap gap-2">
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-5 w-16 rounded-full" />
        </div>

        {/* Số học viên */}
        <Skeleton className="h-3 w-1/2" />

        {/* Ngày tạo */}
        <Skeleton className="h-3 w-1/3" />

        {/* Actions */}
        <div className="grid md:grid-cols-2 gap-2 pt-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-8 w-full rounded-md" />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
