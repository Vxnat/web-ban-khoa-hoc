import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import courseImg from "@/public/img/course.webp";
import { useRouter } from "next/navigation";
import { Loader2Icon } from "lucide-react";
import CourseStatus from "@/constants/course-status";
import { MyCourse } from "@/type/course";
export const CourseCard = ({
  course,
  handlePendingCourse,
  handleDeleteCourse,
  loadingSubmit,
  loadingDelete,
}: {
  course: MyCourse;
  handlePendingCourse: (id: number) => void;
  handleDeleteCourse: (id: number) => void;
  loadingSubmit: boolean;
  loadingDelete: boolean;
}) => {
  const router = useRouter();

  return (
    <Card className="rounded-xl shadow shadow-blue-200 overflow-hidden px-4">
      <div className="relative w-full aspect-video">
        <Image
          src={course.thumbnail || courseImg}
          alt={course.title}
          fill
          loading="lazy"
          className="w-full object-cover rounded-md"
        />
      </div>
      <CardContent className="p-0 space-y-2">
        <div className="flex justify-between items-center flex-wrap gap-2">
          <h3 className="font-semibold text-base line-clamp-2">
            {course.title}
          </h3>
          <span
            className={`text-xs px-2 py-1 rounded-full whitespace-nowrap ${
              course.status === "approved"
                ? "bg-green-100 text-green-700"
                : course.status === "pending"
                ? "bg-yellow-100 text-yellow-800"
                : course.status === "draft"
                ? "bg-blue-100 text-blue-700"
                : course.status === "rejected"
                ? "bg-pink-100 text-pink-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {CourseStatus.find((item) => item.value === course.status)?.label}
          </span>
        </div>
        <p className="text-sm text-muted-foreground">
          {course.total_students} học viên đã đăng ký
        </p>
        <div className="text-xs text-muted-foreground">
          Ngày tạo: {new Date(course.created_at).toLocaleDateString("vi-VN")}
        </div>
        {/* Actions */}
        <div className="grid md:grid-cols-2 gap-2 pt-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => router.push(`/instructor/courses/edit/${course.id}`)}
          >
            📝 Chỉnh sửa
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              router.push(`/instructor/courses/content/${course.id}`)
            }
          >
            📋 Nội dung
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={() => handleDeleteCourse(course.id)}
            disabled={loadingDelete}
          >
            {loadingDelete && <Loader2Icon className="animate-spin" />}
            🗑️ Xóa
          </Button>
          {(course.status === "draft" || course.status === "rejected") && (
            <Button
              variant="default"
              size="sm"
              disabled={loadingSubmit}
              onClick={() => handlePendingCourse(course.id)}
            >
              {loadingSubmit && <Loader2Icon className="animate-spin" />}
              🚀 Gửi xét duyệt
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
