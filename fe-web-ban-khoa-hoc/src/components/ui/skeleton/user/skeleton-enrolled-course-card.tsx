import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonEnrolledCourseCard() {
  return (
    <div className="bg-white border border-gray-100 rounded-lg overflow-hidden shadow-sm">
      <div className="flex gap-4 p-4">
        {/* Thumbnail */}
        <Skeleton className="w-24 h-16 rounded-md" />

        <div className="flex-1 space-y-2">
          {/* Title */}
          <Skeleton className="h-4 w-3/4" />
          {/* Instructor */}
          <Skeleton className="h-3 w-1/3" />

          {/* Progress / Button */}
          <div className="space-y-2">
            <Skeleton className="h-2 w-full rounded-full" />
            <Skeleton className="h-3 w-20" />
          </div>
        </div>
      </div>
    </div>
  );
}
