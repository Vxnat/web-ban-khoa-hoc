import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonRelatedCourseCard() {
  return (
    <div className="flex items-center gap-4 border border-gray-100 rounded-md p-3 shadow-sm">
      {/* Left: Image + Info */}
      <div className="flex items-start gap-3 flex-1">
        <Skeleton className="w-24 h-16 rounded" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-40" /> {/* tiêu đề */}
          <Skeleton className="h-3 w-24" /> {/* instructor */}
          <Skeleton className="h-3 w-16" /> {/* rating */}
        </div>
      </div>

      {/* Right: Giá + Tim */}
      <div className="flex gap-3 items-center">
        <div className="space-y-1 text-right">
          <Skeleton className="h-3 w-16" /> {/* giá gạch */}
          <Skeleton className="h-4 w-20" /> {/* giá chính */}
        </div>
        <Skeleton className="h-6 w-6 rounded-full" /> {/* nút tim */}
      </div>
    </div>
  );
}
