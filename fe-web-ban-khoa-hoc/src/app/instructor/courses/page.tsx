"use client";

import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Toaster } from "sonner";
import { CourseCard } from "@/components/ui/instructor/card/course-card";
import Pagination from "@/components/ui/pagination";
import CourseStatus from "@/constants/course-status";
import useMyCoursePage from "@/hooks/course/useMyCoursePage";
import SkeletonCourseCard from "@/components/ui/skeleton/instructor/skeleton-course-card";

export default function MyCoursesPage() {
  const router = useRouter();
  const {
    myCourses,
    isLoadingMyCourses,
    page,
    handlePageChange,
    filters,
    handleFiltersChange,
    isPendingCourse,
    handlePendingCourse,
    isDeleting,
    handleDeleteCourse,
  } = useMyCoursePage();

  return (
    <div className="space-y-4">
      <Toaster position="top-right" />
      <div className="flex flex-wrap flex-col md:flex-row gap-2 md:items-center md:justify-between">
        <h1 className="text-xl font-semibold">📚 Quản lý Khóa học</h1>
        <Button
          variant="default"
          size="sm"
          className="self-start md:self-auto"
          onClick={() => router.push("/instructor/courses/add")}
        >
          📗 Thêm khóa học
        </Button>
      </div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Tabs filter */}
        <Tabs value={filters.status} defaultValue="all">
          <TabsList
            className={`flex-row justify-center rounded-lg border p-1 hidden md:flex`}
          >
            {[
              { label: "Tất cả", value: "all" },
              ...CourseStatus.map((status) => ({
                label: status.label,
                value: status.value,
              })),
            ].map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                onClick={() => handleFiltersChange("status", tab.value)}
                className="flex-shrink-0"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <Select
          value={filters.status}
          onValueChange={(value) => handleFiltersChange("status", value)}
          defaultValue="all"
        >
          <SelectTrigger className="md:w-40 w-full md:hidden">
            <SelectValue placeholder="Trạng thái" />
          </SelectTrigger>
          <SelectContent>
            {[
              { label: "Tất cả", value: "all" },
              ...CourseStatus.map((status) => ({
                label: status.label,
                value: status.value,
              })),
            ].map((tab) => (
              <SelectItem
                key={tab.value}
                value={tab.value}
                onClick={() => handleFiltersChange("status", tab.value)}
              >
                {tab.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Input + Sort */}
        <div className="flex flex-col md:flex-row md:items-center gap-2">
          <Input
            type="search"
            placeholder="Tìm theo tên khóa học..."
            className="w-full md:max-w-xs"
            value={filters.keyword}
            onChange={(e) => handleFiltersChange("keyword", e.target.value)}
          />
          <Select
            value={filters.studentSort}
            onValueChange={(value) => handleFiltersChange("studentSort", value)}
          >
            <SelectTrigger className="md:w-40 w-full">
              <SelectValue placeholder="Sắp xếp theo HV" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="desc">HV nhiều nhất</SelectItem>
              <SelectItem value="asc">HV ít nhất</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="text-sm text-muted-foreground">
        Tổng số khóa học: {myCourses?.total}
      </div>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {isLoadingMyCourses
          ? Array.from({ length: 4 }).map((_, i) => (
              <SkeletonCourseCard key={i} />
            ))
          : myCourses?.data?.map((course: any) => (
              <CourseCard
                key={course.id}
                course={course}
                handlePendingCourse={handlePendingCourse}
                handleDeleteCourse={handleDeleteCourse}
                loadingSubmit={isPendingCourse}
                loadingDelete={isDeleting}
              />
            ))}
      </div>

      <Pagination
        currentPage={page}
        totalPages={myCourses?.totalPages || 1}
        onClick={handlePageChange}
      />
    </div>
  );
}
