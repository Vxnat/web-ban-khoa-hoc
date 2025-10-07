import React from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import courseImg from "@/public/img/course.webp";
import { CourseEnrollment } from "@/type/course-enrollment";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function EnrolledCourseCard({
  course: enrolledCourse,
}: {
  course: CourseEnrollment;
}) {
  const router = useRouter();
  const { title, instructor, progress } = enrolledCourse.course;
  const progressColor = () => {
    return progress?.completed_percent >= 70
      ? "bg-linear-to-r from-[#1CD8D2] to-[#93EDC7]"
      : progress?.completed_percent >= 30
      ? "bg-linear-to-r from-[#FF8008] to-[#FFC837]"
      : "bg-linear-to-r from-[#EB3349] to-[#F45C43]";
  };

  return (
    <div className="bg-white border border-gray-100 rounded-lg overflow-hidden shadow-sm">
      <div className="flex gap-4 p-4">
        <Link href={`/dashboard/user/course/${enrolledCourse.course.id}/learn`}>
          <div className="w-24 h-16 relative">
            <Image
              src={enrolledCourse.course.thumbnail || courseImg}
              alt={title}
              fill
              className="rounded-md object-cover"
            />
          </div>
        </Link>
        <div className="flex-1">
          <h4 className="font-semibold text-sm mb-1 line-clamp-2">{title}</h4>
          <p className="text-xs text-gray-500 mb-2">{instructor}</p>

          {progress === null || progress.completed_percent === 0 ? (
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                router.push(
                  `/dashboard/user/course/${enrolledCourse.course.id}/learn`
                )
              }
            >
              <span
                style={{
                  background:
                    "linear-gradient(to right, #4CB8C4 0%, #3CD3AD 100%)",
                  WebkitBackgroundClip: "text",
                  color: "transparent",
                }}
              >
                Bắt đầu học
              </span>
            </Button>
          ) : progress.is_completed ? (
            <p
              className="text-sm font-medium"
              style={{
                background:
                  "linear-gradient(to right, #30cfd0 0%, #330867 100%)",
                WebkitBackgroundClip: "text",
                color: "transparent",
              }}
            >
              Đã hoàn thành
            </p>
          ) : (
            <div>
              <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full ${progressColor()}`}
                  style={{ width: `${progress.completed_percent ?? 0}%` }}
                ></div>
              </div>
              <p className="text-xs text-gray-600 mt-1">
                {progress?.completed_percent}% hoàn thành
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
