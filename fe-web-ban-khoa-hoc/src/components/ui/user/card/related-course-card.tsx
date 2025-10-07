"use client";
import Image from "next/image";
import courseImg from "@/public/img/course.webp";
import { Course } from "@/type/course";
import { Star } from "lucide-react";
import FavoriteButton from "../../favorite-button";
import { formatCurrency } from "@/utils/FormData";
import Link from "next/link";
import useCourseDetail from "@/hooks/course/useCourseDetail";

export default function RelatedCourseCard({ course }: { course: Course }) {
  const { status, handleAction } = useCourseDetail({
    courseId: course.id,
    courseStatus: {
      is_favorite_course: course.is_favorite_course ?? false,
      is_cart_item: course.is_cart_item ?? false,
      is_course_enrollment: course.is_course_enrollment ?? false,
    },
  });

  return (
    <div className="flex items-center gap-4 border border-gray-100 rounded-md p-3 shadow-sm shadow-[#c2ffed]">
      {/* Left: Image + Info */}
      <div className="flex items-start gap-3 flex-1">
        <Link href={`/courses/${course.slug}`}>
          <div className="relative w-24 h-16">
            <Image
              src={course.thumbnail || courseImg}
              alt={course.title}
              fill
              className="rounded object-cover"
            />
          </div>
        </Link>
        <div>
          <Link href={`/courses/${course.slug}`}>
            <h4 className="font-semibold text-sm mb-1">{course.title}</h4>
          </Link>
          <p className="text-xs text-gray-500 mb-1">{course.instructor}</p>
          <div className="flex items-center gap-1 text-yellow-500 text-sm">
            <Star size={14} fill="currentColor" />
            <span>{Math.round(course.average_rating).toFixed(1)}</span>
          </div>
        </div>
      </div>

      {/* Right: Giá + Tim */}
      <div className="flex gap-3 text-right">
        {course.discounted_price ? (
          <span>
            <p className="text-sm text-gray-400 line-through">
              {formatCurrency(course.original_price)}
            </p>
            <p className="text-red-600 font-semibold text-sm">
              {formatCurrency(course.discounted_price)}
            </p>
          </span>
        ) : (
          <p className="text-red-600 font-semibold text-sm">
            {formatCurrency(course.original_price)}
          </p>
        )}
        <span onClick={handleAction}>
          <FavoriteButton
            courseId={course.id}
            isFavorite={status?.is_favorite_course}
          />
        </span>
      </div>
    </div>
  );
}
