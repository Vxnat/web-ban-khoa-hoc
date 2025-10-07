import React from "react";
import { Skeleton } from "@/components/ui/skeleton";
import SkeletonTeacherCourseCard from "@/components/ui/skeleton/user/skeleton-teacher-course-card";

export default function SkeletonTeacherPage() {
  return (
    <div className="w-full">
      {/* Hero Section Skeleton */}
      <div className="mb-10 bg-gradient-to-r from-[#66ddb5]  to-[#BDFFF3]">
        <span className="max-w-6xl mx-auto py-10 px-4 flex flex-col md:flex-row gap-6 items-center">
          {/* Avatar */}
          <Skeleton className="w-32 h-32 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-6 w-40" />
            <Skeleton className="h-4 w-24" />
          </div>
        </span>
      </div>

      {/* Intro Section Skeleton */}
      <div className="max-w-6xl mx-auto py-2 px-4 flex flex-col lg:flex-row gap-8 mb-10">
        <div className="flex-1 space-y-2">
          <Skeleton className="h-5 w-28" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-2/3" />
        </div>
        <div className="flex-1 aspect-video">
          <Skeleton className="w-full h-full rounded-md" />
        </div>
      </div>

      {/* Courses Section Skeleton */}
      <div className="max-w-6xl mx-auto py-2 px-4">
        <Skeleton className="h-5 w-40 mb-4" />
        <div className="space-y-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <SkeletonTeacherCourseCard key={i} />
          ))}
          {/* Pagination Skeleton */}
          <div className="flex gap-2 mt-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="w-8 h-8 rounded-md" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
