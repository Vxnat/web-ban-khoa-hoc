"use client";
import React from "react";
import Image from "next/image";
import courseImg from "@/public/img/course.webp";
import { Star } from "lucide-react";
import FavoriteButton from "../../favorite-button";
import { FavoriteCourse } from "@/type/favorite-course";
import { formatCurrency } from "@/utils/FormData";
import Link from "next/link";
import useCourseDetail from "@/hooks/course/useCourseDetail";
export function FavoriteCourseCard({ course: fc }: { course: FavoriteCourse }) {
  const {
    title,
    slug,
    instructor,
    average_rating,
    original_price,
    discounted_price,
  } = fc;
  const { status, handleAction } = useCourseDetail({
    courseId: fc.id,
    courseStatus: {
      is_favorite_course: true,
      is_cart_item: false,
      is_course_enrollment: false,
    },
  });

  return (
    <div className="bg-white border border-gray-100 rounded-lg p-4 flex gap-4 items-start shadow-sm">
      <Link href={`/courses/${slug}`}>
        <div className="w-24 h-16 relative">
          <Image
            src={fc.thumbnail || courseImg}
            alt={title}
            fill
            className="rounded-md object-cover"
          />
        </div>
      </Link>
      <div className="flex-1">
        <Link href={`/courses/${slug}`}>
          <h4 className="font-semibold text-sm mb-1 line-clamp-2">{title}</h4>
        </Link>
        <p className="text-xs text-gray-500 mb-1">{instructor.name}</p>
        <div className="flex items-center gap-1 text-yellow-500 text-xs mb-1">
          <Star size={14} fill="currentColor" />
          <span>{Math.round(average_rating).toFixed(1)}</span>
        </div>
        <div className="text-sm">
          {discounted_price ? (
            <React.Fragment>
              <span className="line-through text-gray-400 mr-2">
                {formatCurrency(original_price)}
              </span>
              <span className="text-red-600 font-semibold">
                {formatCurrency(discounted_price)}
              </span>
            </React.Fragment>
          ) : (
            <span className="text-red-600 font-semibold">
              {formatCurrency(original_price)}
            </span>
          )}
        </div>
      </div>
      <span onClick={handleAction}>
        <FavoriteButton
          courseId={fc.id}
          isFavorite={status?.is_favorite_course}
        />
      </span>
    </div>
  );
}
