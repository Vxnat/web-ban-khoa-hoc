import { Skeleton } from "@/components/ui/skeleton";
import React from "react";

export default function SkeletonCartCard() {
  return (
    <div className="relative md:static flex flex-wrap items-center gap-4 border p-3 rounded-md bg-white">
      {/* Checkbox placeholder */}
      <Skeleton className="w-5 h-5 rounded-sm" />

      {/* Thumbnail */}
      <Skeleton className="w-24 h-16 rounded" />

      {/* Content */}
      <div className="flex-1 space-y-2">
        {/* Title */}
        <Skeleton className="h-4 w-3/4" />
        {/* Price */}
        <div className="flex items-center gap-2">
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-4 w-20" />
        </div>
      </div>
    </div>
  );
}
