import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonTeacherCourseCard() {
  return (
    <div className="relative md:static flex flex-wrap gap-4 border border-gray-100 rounded-md p-4 shadow-sm">
      {/* Thumbnail */}
      <Skeleton className="w-40 h-28 rounded" />

      {/* Nội dung */}
      <div className="flex-1/2 space-y-2">
        {/* Title */}
        <Skeleton className="h-5 w-3/4" />
        {/* Meta info */}
        <Skeleton className="h-4 w-1/2" />
        {/* Benefits */}
        <div className="space-y-1">
          <Skeleton className="h-3 w-5/6" />
          <Skeleton className="h-3 w-2/3" />
          <Skeleton className="h-3 w-1/2" />
        </div>
        {/* Pricing */}
        <div className="space-y-1">
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-5 w-24" />
          <Skeleton className="h-3 w-20" />
        </div>
      </div>

      {/* Favorite button */}
      <span className="absolute md:static top-2 right-2">
        <Skeleton className="w-6 h-6 rounded-full" />
      </span>
    </div>
  );
}
