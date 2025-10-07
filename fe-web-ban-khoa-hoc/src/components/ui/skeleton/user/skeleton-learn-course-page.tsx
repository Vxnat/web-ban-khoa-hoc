"use client";
import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonLearnCoursePage() {
  return (
    <div className="flex md:flex-row flex-col min-h-screen">
      {/* BÊN TRÁI */}
      <div className="flex-1 px-4 py-6 space-y-6">
        {/* Video Player */}
        <Skeleton className="w-full h-64 rounded-md" />

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            <Skeleton className="h-9 w-24 rounded-md" />
            <Skeleton className="h-9 w-24 rounded-md" />
          </div>
          <Skeleton className="h-9 w-9 rounded-md" />
        </div>

        {/* Tên bài học */}
        <Skeleton className="h-6 w-1/2" />

        {/* Tabs */}
        <div className="flex gap-4 mt-4">
          <Skeleton className="h-9 w-24 rounded-md" />
          <Skeleton className="h-9 w-24 rounded-md" />
          <Skeleton className="h-9 w-24 rounded-md" />
        </div>

        {/* Nội dung tab */}
        <div className="space-y-2 mt-4">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-2/3" />
        </div>
      </div>

      {/* BÊN PHẢI (Sidebar) */}
      <div className="w-full md:max-w-sm border-l px-4 py-6 bg-white">
        <div className="flex justify-between items-center mb-4">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-8 w-8 rounded-md" />
        </div>

        {/* Sections */}
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="space-y-2">
              <Skeleton className="h-4 w-2/3" />
              <div className="space-y-2 pl-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-4 w-4/5" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
