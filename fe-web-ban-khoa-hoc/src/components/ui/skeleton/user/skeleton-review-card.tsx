import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonReviewCard() {
  return (
    <div className="border border-gray-100 shadow rounded-md p-3 flex gap-3">
      {/* Avatar */}
      <Skeleton className="w-10 h-10 rounded-full flex-shrink-0" />

      {/* Nội dung */}
      <div className="flex-1 space-y-2">
        {/* Stars */}
        <div className="flex gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="w-4 h-4 rounded" />
          ))}
        </div>

        {/* Tên user */}
        <Skeleton className="h-4 w-32" />

        {/* Comment */}
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />

        {/* Ngày */}
        <Skeleton className="h-3 w-20" />
      </div>
    </div>
  );
}
