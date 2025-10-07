import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonFavoriteCourseCard() {
  return (
    <div className="bg-white border border-gray-100 rounded-lg p-4 flex gap-4 items-start shadow-sm">
      {/* Thumbnail */}
      <Skeleton className="w-24 h-16 rounded-md" />

      <div className="flex-1 space-y-2">
        {/* Title */}
        <Skeleton className="h-4 w-3/4" />
        {/* Instructor */}
        <Skeleton className="h-3 w-1/3" />
        {/* Rating */}
        <Skeleton className="h-3 w-16" />
        {/* Price */}
        <div className="flex gap-2">
          <Skeleton className="h-4 w-14" />
          <Skeleton className="h-4 w-20" />
        </div>
      </div>

      {/* Favorite button */}
      <Skeleton className="w-6 h-6 rounded-full" />
    </div>
  );
}
