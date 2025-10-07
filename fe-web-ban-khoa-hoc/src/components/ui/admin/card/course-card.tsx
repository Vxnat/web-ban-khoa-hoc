import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import courseImg from "@/public/img/course.webp";
import avatarImg from "@/public/img/user.avif";
import Image from "next/image";
import { useRouter } from "next/navigation";
import CourseStatus from "@/constants/course-status";
import { formatCurrency } from "@/utils/FormData";
import getCourseStatusColor from "@/utils/CourseStatusColor";
import { CourseDetail } from "@/type/course";

export default function CourseCard({ course }: { course: CourseDetail }) {
  const router = useRouter();

  return (
    <Card>
      <CardHeader className="p-2">
        <div className="relative w-full aspect-video">
          <Image
            src={course.thumbnail || courseImg}
            alt={course.title}
            className="object-cover rounded-md"
            fill
            loading="lazy"
          />
        </div>
      </CardHeader>
      <CardContent className="space-y-2 p-4">
        <div className="flex justify-between items-start">
          <h2 className="font-semibold text-base">{course.title}</h2>
          <Badge
            className={`${getCourseStatusColor(course.status)} text-gray-100`}
          >
            {
              CourseStatus.find((status) => status.value === course.status)
                ?.label
            }
          </Badge>
        </div>

        <div className="text-sm space-x-1">
          <strong>💰</strong>
          {course.discounted_price ? (
            <>
              <span className="line-through text-muted-foreground">
                {formatCurrency(course.original_price)}
              </span>
              <span className="text-green-600 font-semibold">
                {formatCurrency(course.discounted_price)}
              </span>
            </>
          ) : (
            <span className="text-green-600 font-semibold">
              {formatCurrency(course.original_price)}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <div className="relative w-7 h-7">
            <Image
              src={course.instructor.avatar_url || avatarImg}
              alt={course.instructor.name}
              fill
              className="object-cover rounded-full"
            />
          </div>
          <span>{course.instructor.name}</span>
        </div>

        <div className="text-xs text-muted-foreground">
          🕒 {new Date(course.created_at).toLocaleDateString("vi-VN")}
        </div>

        <div className="flex gap-2 pt-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => router.push(`/admin/courses/${course.id}/review`)}
          >
            👁️ Xem
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
