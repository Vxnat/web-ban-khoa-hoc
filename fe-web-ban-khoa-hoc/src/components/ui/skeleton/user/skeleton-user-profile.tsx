"use client";
import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonUserProfile() {
  return (
    <div className="max-w-2xl md:mx-auto px-4 py-8 space-y-6 border border-gray-200 shadow mt-4 mx-4 rounded-lg">
      {/* Avatar */}
      <div className="flex justify-center">
        <Skeleton className="w-32 h-32 rounded-full" />
      </div>

      {/* Form fields */}
      <div className="space-y-4">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>

      {/* Actions */}
      <div className="flex gap-4 pt-4">
        <Skeleton className="h-10 w-32 rounded-md" />
        <Skeleton className="h-10 w-24 rounded-md" />
      </div>
    </div>
  );
}
