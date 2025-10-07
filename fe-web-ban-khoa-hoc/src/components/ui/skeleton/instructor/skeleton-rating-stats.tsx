import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonRatingStats() {
  return (
    <div className="text-sm text-muted-foreground space-y-4">
      {/* Trung bình đánh giá */}
      <div className="flex items-center gap-2">
        <Skeleton className="h-4 w-32" />
      </div>

      {/* Chart skeleton */}
      <div className="space-y-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex items-center gap-2">
            <Skeleton className="h-4 w-8" /> {/* Nhãn: 5⭐, 4⭐... */}
            <Skeleton className="h-4 flex-1" /> {/* Thanh bar */}
            <Skeleton className="h-4 w-10" /> {/* Số lượng */}
          </div>
        ))}
      </div>
    </div>
  );
}
