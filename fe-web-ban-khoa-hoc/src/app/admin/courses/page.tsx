"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import CourseStatus from "@/constants/course-status";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { CourseDetail } from "@/type/course";
import Pagination from "@/components/ui/pagination";
import CourseCard from "@/components/ui/admin/card/course-card";
import useAllCoursePage from "@/hooks/course/useAllCoursePage";
import SkeletonCourseCard from "@/components/ui/skeleton/instructor/skeleton-course-card";

export default function AllCoursesPage() {
  const {
    allCourses,
    isLoadingAllCourses,
    filters,
    handleFiltersChange,
    page,
    handlePageChange,
  } = useAllCoursePage();

  return (
    <div className="p-4 space-y-6">
      <h1 className="text-xl font-bold">📚 Quản lý khóa học</h1>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-2">
          <Tabs
            value={filters.status}
            onValueChange={(value) => handleFiltersChange("status", value)}
            className="w-full hidden md:block"
            defaultValue="all"
          >
            <TabsList className="flex flex-wrap gap-2">
              <TabsTrigger value="all">Tất cả</TabsTrigger>
              {CourseStatus.filter((c) => c.value !== "draft").map((status) => (
                <TabsTrigger key={status.value} value={status.value}>
                  {status.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          <Select
            value={filters.status}
            onValueChange={(val) => handleFiltersChange("status", val)}
            defaultValue="all"
          >
            <SelectTrigger className="w-full md:hidden">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả</SelectItem>
              {CourseStatus.filter((c) => c.value !== "draft").map((status) => (
                <SelectItem key={status.value} value={status.value}>
                  {status.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={filters.time}
            onValueChange={(val) => handleFiltersChange("time", val)}
            defaultValue="newest"
          >
            <SelectTrigger
              className={`w-full md:w-48 ${isLoadingAllCourses && "hidden"}`}
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Mới nhất</SelectItem>
              <SelectItem value="oldest">Cũ nhất</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Input
          placeholder="🔍 Tìm theo tên khóa học..."
          value={filters.keyword}
          onChange={(e) => handleFiltersChange("keyword", e.target.value)}
          className="w-[300px]"
        />
      </div>

      {!isLoadingAllCourses && allCourses?.data.length === 0 && (
        <div className="text-center text-muted-foreground text-sm">
          Danh sách trống
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {isLoadingAllCourses
          ? Array.from({ length: 4 }).map((_, i) => (
              <SkeletonCourseCard key={i} />
            ))
          : allCourses?.data.map((course: CourseDetail) => (
              <CourseCard key={course.id} course={course} />
            ))}
      </div>

      <Pagination
        currentPage={page}
        totalPages={allCourses?.totalPages || 1}
        onClick={handlePageChange}
      />
    </div>
  );
}
