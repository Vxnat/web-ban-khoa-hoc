import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import EnrolledCourseCard from "@/components/ui/user/card/enrolled-course-card";
import React from "react";
import Pagination from "../../pagination";
import Spinner from "../../spinner";
import useCourseEnrollmentTab from "@/hooks/course-enrollment/useCourseEnrollmentTab";
import SkeletonEnrolledCourseCard from "../../skeleton/user/skeleton-enrolled-course-card";

export default function CourseEnrollmentTab() {
  const {
    enrolledCourses,
    isLoadingEnrolledCourses,
    filters,
    handleFiltersChange,
    handlePageChange,
    page,
    instructors,
    isLoadingInstructors,
  } = useCourseEnrollmentTab();

  return (
    <React.Fragment>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div className="flex flex-wrap gap-4">
          <Select
            onValueChange={(value) =>
              handleFiltersChange("last_activity", value)
            }
          >
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Truy cập" />
            </SelectTrigger>
            <SelectContent defaultValue="all">
              <SelectItem value="all">Tất cả</SelectItem>
              <SelectItem value="recent">Truy cập gần nhất</SelectItem>
              <SelectItem value="oldest">Lâu chưa truy cập</SelectItem>
            </SelectContent>
          </Select>
          <Select
            onValueChange={(value) => handleFiltersChange("status", value)}
          >
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Tình trạng" />
            </SelectTrigger>
            <SelectContent defaultValue="all">
              <SelectItem value="all">Tất cả</SelectItem>
              <SelectItem value="learned">Đã học</SelectItem>
              <SelectItem value="not-learned">Chưa học</SelectItem>
            </SelectContent>
          </Select>
          <Select
            onValueChange={(value) => handleFiltersChange("instructor", value)}
          >
            <SelectTrigger className="w-48" defaultValue={"all"}>
              <SelectValue placeholder="Giảng viên" />
            </SelectTrigger>
            <SelectContent defaultValue="all">
              <SelectItem value="all">Tất cả</SelectItem>
              {isLoadingInstructors ? (
                <Spinner center />
              ) : (
                instructors?.data.map((instructor) => (
                  <SelectItem key={instructor.id} value={String(instructor.id)}>
                    {instructor.name}
                  </SelectItem>
                ))
              )}
            </SelectContent>
          </Select>
        </div>

        <Input
          type="text"
          placeholder="Tìm tên khóa học..."
          value={filters.keyword}
          onChange={(e) => handleFiltersChange("keyword", e.target.value)}
          className="w-full md:w-72"
        />
      </div>
      <React.Fragment>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoadingEnrolledCourses
            ? Array.from({ length: 3 }, (_, i) => (
                <SkeletonEnrolledCourseCard key={i} />
              ))
            : enrolledCourses?.data && (
                <React.Fragment>
                  {enrolledCourses?.data.map((course) => (
                    <EnrolledCourseCard key={course.id} course={course} />
                  ))}
                </React.Fragment>
              )}
        </div>
        {!isLoadingEnrolledCourses && !enrolledCourses?.data.length && (
          <div className="text-center text-sm text-gray-500">
            Danh sách trống
          </div>
        )}
        <Pagination
          currentPage={page}
          totalPages={enrolledCourses?.totalPages || 1}
          onClick={handlePageChange}
        />
      </React.Fragment>
    </React.Fragment>
  );
}
