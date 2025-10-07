"use client";

import { Input } from "@/components/ui/input";
import StudentCard from "@/components/ui/instructor/card/student-card";
import { CourseSelect } from "@/components/ui/instructor/course-select/course-select";
import Pagination from "@/components/ui/pagination";
import SkeletonStudentCard from "@/components/ui/skeleton/instructor/skeleton-student-card";
import useStudentPage from "@/hooks/student/useStudentPage";

export default function EnrolledStudentsPage() {
  const {
    students,
    isLoadingStudents,
    page,
    handlePageChange,
    keyword,
    setKeyword,
    selectedCourseId,
    setSelectedCourseId,
  } = useStudentPage();

  return (
    <div className="p-4 space-y-6">
      <h1 className="text-xl font-semibold">👩🏻‍🎓 Học viên</h1>

      <div className="flex flex-col md:flex-row gap-4 items-center">
        <CourseSelect
          value={selectedCourseId}
          onCourseSelect={(id: number) => {
            setSelectedCourseId(id);
            handlePageChange(1);
          }}
        />
        <Input
          type="search"
          placeholder="Tìm theo tên học viên..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          className={`max-w-xs ${!selectedCourseId && "hidden"}`}
        />
      </div>

      {selectedCourseId && (
        <>
          <div className="text-sm text-muted-foreground">
            Tổng học viên: {students?.totalStudent ?? 0}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {isLoadingStudents
              ? Array.from({ length: 3 }).map((_, i) => (
                  <SkeletonStudentCard key={i} />
                ))
              : students?.data.map((student: Student) => (
                  <StudentCard key={student.id} student={student} />
                ))}
          </div>
        </>
      )}
      <Pagination
        currentPage={page}
        totalPages={students?.totalPages || 1}
        onClick={handlePageChange}
      />
    </div>
  );
}
