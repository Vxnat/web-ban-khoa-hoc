import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonReviewCard() {
  return (
    <Card>
      <CardContent className="p-4 space-y-2">
        {/* User name */}
        <Skeleton className="h-4 w-32" />

        {/* Stars */}
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-4 w-4 rounded" />
          ))}
        </div>

        {/* Comment */}
        <div className="space-y-1">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-5/6" />
        </div>

        {/* Date */}
        <div className="flex justify-end">
          <Skeleton className="h-3 w-16" />
        </div>
      </CardContent>
    </Card>
  );
}
