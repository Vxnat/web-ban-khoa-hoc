"use client";

import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonCourseDetailPage() {
  return (
    <div>
      {/* Hero Section */}
      <div className="w-full bg-gradient-to-r from-[#2193b0] via-[#79CBCA] to-[#6dd5ed]">
        <div className="max-w-6xl mx-auto py-10 px-4 flex flex-col md:flex-row gap-6 mb-8">
          <div className="flex-1 space-y-4">
            <Skeleton className="h-8 w-3/4" /> {/* Title */}
            <Skeleton className="h-4 w-full" /> {/* Desc line 1 */}
            <Skeleton className="h-4 w-2/3" /> {/* Desc line 2 */}
            <Skeleton className="h-4 w-40" /> {/* Instructor */}
          </div>
          <Skeleton className="md:w-[400px] h-[220px] rounded-lg" />{" "}
          {/* Image */}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 flex flex-col-reverse lg:flex-row gap-6">
        {/* Left Content */}
        <div className="flex-1 space-y-6">
          {/* Benefits */}
          <Card className="p-4 space-y-2">
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-4 w-3/4" />
          </Card>

          {/* Introduction */}
          <Card className="p-4 space-y-2">
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-4 w-24" />
          </Card>

          {/* Course Content */}
          <Card className="p-4 space-y-2">
            <Skeleton className="h-5 w-48" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </Card>

          {/* Categories */}
          <div className="space-y-2">
            <Skeleton className="h-5 w-48" />
            <div className="flex gap-2 flex-wrap">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-8 w-20 rounded-md" />
              ))}
            </div>
          </div>

          {/* Related Courses */}
          <div className="space-y-2">
            <Skeleton className="h-5 w-48" />
            {Array.from({ length: 2 }).map((_, i) => (
              <Skeleton key={i} className="h-20 w-full rounded-md" />
            ))}
          </div>

          {/* Ratings */}
          <div className="space-y-2">
            <Skeleton className="h-5 w-48" />
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-16 w-full rounded-md" />
            ))}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-full md:w-[400px] h-fit border border-gray-100 rounded-lg p-4 space-y-4 bg-white shadow-sm">
          <Skeleton className="h-6 w-32" /> {/* Giá */}
          <div className="flex gap-2">
            <Skeleton className="h-9 w-full rounded-md" /> {/* Action button */}
            <Skeleton className="h-9 w-9 rounded-full" /> {/* Favorite */}
          </div>
          <div className="space-y-2">
            <Skeleton className="h-4 w-56" />
            <Skeleton className="h-4 w-40" />
            <Skeleton className="h-4 w-48" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-9 w-full" /> {/* Input discount */}
            <Skeleton className="h-4 w-60" /> {/* Discount info */}
            <Skeleton className="h-9 w-full" /> {/* Apply button */}
          </div>
        </div>
      </div>
    </div>
  );
}
