import { Course } from "@/type/course";
import {
  flip,
  FloatingPortal,
  offset,
  shift,
  useFloating,
  useHover,
  useInteractions,
} from "@floating-ui/react";
import { Star } from "lucide-react";
import { Button } from "../../button";
import Image from "next/image";
import courseImg from "@/public/img/course.webp";
import React, { useState } from "react";
import { safePolygon } from "@floating-ui/react";
import { useRouter } from "next/navigation";
import FavoriteButton from "../../favorite-button";
import { formatCurrency } from "@/utils/FormData";
import useCourseDetail from "@/hooks/course/useCourseDetail";

export default function CourseCard({ course }: { course: Course }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const { refs, floatingStyles, context } = useFloating({
    middleware: [offset(10), shift(), flip()],
    open,
    onOpenChange: setOpen,
    placement: "right-start",
    strategy: "fixed",
  });
  const hover = useHover(context, {
    handleClose: safePolygon(),
  });
  const { getReferenceProps, getFloatingProps } = useInteractions([hover]);
  const { status, handleAction } = useCourseDetail({
    courseId: course.id,
    courseStatus: {
      is_favorite_course: course.is_favorite_course,
      is_cart_item: course.is_cart_item,
      is_course_enrollment: course.is_course_enrollment,
    },
  });

  return (
    <div
      ref={refs.setReference}
      {...getReferenceProps()}
      className={`border rounded-lg p-4 relative cursor-pointer transition-all duration-200 hover:shadow-lg ${
        status?.is_course_enrollment
          ? "hover:shadow-[#43C6AC]/40"
          : status?.is_cart_item
          ? "hover:shadow-[#1cefff]/30"
          : "hover:shadow-[#FFAFBD]/40"
      }`}
    >
      <span onClick={() => router.push(`/courses/${course.slug}`)}>
        <div className="relative w-full h-40 mb-2">
          <Image
            src={course.thumbnail || courseImg}
            alt={course.title}
            fill
            className="object-cover rounded-lg"
          />
        </div>
        <h4 className="font-semibold text-base mb-1">{course.title}</h4>
        <p className="text-sm text-gray-600">{course.instructor}</p>
        <div className="flex items-center gap-1 text-yellow-500 mt-1">
          <Star size={14} fill="currentColor" />
          <span className="text-sm">
            {Math.round(course.average_rating).toFixed(1)}
          </span>
        </div>
        <div className="mt-2">
          {course.discounted_price ? (
            <React.Fragment>
              <span className="text-gray-400 line-through mr-2">
                {formatCurrency(course.original_price)}
              </span>
              <span className="text-red-600 font-bold">
                {formatCurrency(course.discounted_price)}
              </span>
            </React.Fragment>
          ) : (
            <span className="text-red-600 font-bold">
              {formatCurrency(course.original_price)}
            </span>
          )}
        </div>
      </span>

      <FloatingPortal>
        {open && (
          <div
            ref={refs.setFloating}
            style={floatingStyles}
            {...getFloatingProps()}
            className="bg-white border border-gray-100 shadow-xl rounded-md p-4 w-80 z-[9999]"
          >
            <h4 className="font-semibold mb-1">{course.title}</h4>
            <p className="text-sm text-gray-700 mb-2">{course.description}</p>
            <ul className="list-disc list-inside text-sm text-gray-600 mb-3">
              {JSON.parse(course.benefits ?? "[]").map(
                (b: string, idx: number) => (
                  <li key={idx}>{b}</li>
                )
              )}
            </ul>
            <span className="flex gap-2" onClick={handleAction}>
              {status.is_course_enrollment ? (
                <Button
                  size="sm"
                  className="flex-1 bg-linear-to-r from-[#4AC29A] to-[#30E8BF] hover:opacity-80"
                  data-id={course.id}
                  data-action="study"
                >
                  Vào học
                </Button>
              ) : status.is_cart_item ? (
                <Button
                  size="sm"
                  className="flex-1 bg-linear-to-r from-[#6243ff] to-[#20BDFF] hover:opacity-80"
                  data-id={course.id}
                  data-action="remove-cart"
                >
                  Đang trong giỏ hàng
                </Button>
              ) : (
                <Button
                  size="sm"
                  className="flex-1 bg-linear-to-r from-[#f857a6] to-[#ff5858] hover:opacity-80"
                  data-id={course.id}
                  data-action="add-cart"
                >
                  Thêm vào giỏ hàng
                </Button>
              )}
              <FavoriteButton
                courseId={course.id}
                isFavorite={status.is_favorite_course}
              />
            </span>
          </div>
        )}
      </FloatingPortal>
    </div>
  );
}
