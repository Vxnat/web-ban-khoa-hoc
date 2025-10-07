import { Skeleton } from "@/components/ui/skeleton";
import React from "react";

export default function SkeletonNotificationCard() {
  return (
    <div className="flex gap-3 items-start bg-gray-50 border rounded-lg p-3 relative">
      {/* Icon placeholder */}
      <Skeleton className="w-3 h-3 rounded" />

      <div className="flex-1 space-y-2">
        {/* Title */}
        <Skeleton className="h-2 w-2/3" />
        {/* Content */}
        <Skeleton className="h-2 w-full" />
        <Skeleton className="h-2 w-4/5" />
        {/* Time */}
        <Skeleton className="h-1 w-16 mt-1" />

        {/* Course thumbnail */}
        <Skeleton className="mt-2 w-15 h-10 rounded" />
      </div>
    </div>
  );
}
