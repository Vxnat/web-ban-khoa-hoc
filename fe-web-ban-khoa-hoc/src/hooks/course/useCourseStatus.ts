import { useEffect, useState } from "react";
import { CourseStatus } from "@/type/course";

export default function useCourseStatus(
  courseId: number,
  initialStatus: CourseStatus
) {
  const [courseStatuses, setCourseStatuses] = useState<
    Record<number, CourseStatus>
  >({});

  useEffect(() => {
    if (initialStatus)
      setCourseStatuses((prev) => ({ ...prev, [courseId]: initialStatus }));
  }, [courseId]);

  return {
    status: courseStatuses[courseId],

    setFavorite: (favorite: boolean) =>
      setCourseStatuses((prev) => ({
        ...prev,
        [courseId]: {
          ...prev[courseId],
          is_favorite_course: favorite,
        },
      })),

    addToCart: () =>
      setCourseStatuses((prev) => ({
        ...prev,
        [courseId]: { ...prev[courseId], is_cart_item: true },
      })),

    removeFromCart: () =>
      setCourseStatuses((prev) => ({
        ...prev,
        [courseId]: { ...prev[courseId], is_cart_item: false },
      })),
  };
}
