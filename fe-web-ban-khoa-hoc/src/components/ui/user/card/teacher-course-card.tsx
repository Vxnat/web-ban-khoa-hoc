import { Course } from "@/type/course";
import courseImg from "@/public/img/course.webp";
import Image from "next/image";
import FavoriteButton from "../../favorite-button";
import Link from "next/link";
import useCourseDetail from "@/hooks/course/useCourseDetail";
import { formatCurrency, formatSeconds, getPercentage } from "@/utils/FormData";

export default function TeacherCourseCard({ course }: { course: Course }) {
  const { status, handleAction } = useCourseDetail({
    courseId: course.id,
    courseStatus: {
      is_favorite_course: course.is_favorite_course ?? false,
      is_cart_item: course.is_cart_item ?? false,
      is_course_enrollment: course.is_course_enrollment ?? false,
    },
  });
  return (
    <div className="relative md:static flex flex-wrap gap-4 border border-gray-100 rounded-md p-4 shadow-sm">
      <Link href={`/courses/${course.slug}`}>
        <div className="w-40 h-28 relative flex-shrink-0">
          <Image
            src={course.thumbnail || courseImg}
            alt={course.title}
            fill
            className="object-cover rounded"
          />
        </div>
      </Link>
      <div className="flex-1/2 space-y-1">
        <Link href={`/courses/${course.slug}`}>
          <h3 className="font-semibold text-base max-w-[85%] line-clamp-2 overflow-ellipsis">
            {course.title}
          </h3>
        </Link>
        <p className="text-sm text-gray-500">
          {course.total_lectures} bài giảng ・{" "}
          {formatSeconds(course.total_durations)}
        </p>
        <ul className="list-disc list-inside text-sm text-gray-600">
          {JSON.parse(course.benefits || "[]").map((b: string, idx: number) => (
            <li key={idx}>{b}</li>
          ))}
        </ul>
        {course.discounted_price ? (
          <span>
            <p className="line-through text-gray-400 text-sm">
              {formatCurrency(course.original_price)}
            </p>
            <p className="text-red-600 font-bold text-lg">
              {formatCurrency(course.discounted_price)}
            </p>
            <p className="text-green-600 text-xs">
              Tiết kiệm{" "}
              {getPercentage(course.original_price, course.discounted_price)}%
            </p>
          </span>
        ) : (
          <p className="text-red-600 font-bold text-lg">
            {formatCurrency(course.original_price)}
          </p>
        )}
      </div>
      <span className="absolute md:static top-2 right-2" onClick={handleAction}>
        <FavoriteButton
          courseId={course.id}
          isFavorite={status?.is_favorite_course}
        />
      </span>
    </div>
  );
}
