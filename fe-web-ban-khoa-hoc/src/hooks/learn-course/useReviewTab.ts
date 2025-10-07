import usePagination from "@/hooks/pagination/usePagination";
import { useState } from "react";
import useRatingByCourseId from "../rating/useRatingByCourseId";
import useCheckUserRatedCourse from "../rating/useCheckUserRatedCourse";
import useRatingStatsByCourseId from "../rating/useRatingStatsByCourseId";

export default function useReviewTab({
  courseId,
}: {
  courseId: number | undefined;
}) {
  const [sortValue, setSortValue] = useState("desc");
  const { page, handlePageChange } = usePagination();

  // Rating
  const { ratings, isLoadingRatings } = useRatingByCourseId({
    courseId: courseId ?? 0,
    page,
    sort: sortValue,
  });

  // Rating stats
  const { ratingStats } = useRatingStatsByCourseId(courseId ?? 0);

  const { isUserRated } = useCheckUserRatedCourse({ courseId: courseId ?? 0 });

  const getStarCount = (star: number) =>
    ratingStats?.data.find((r) => r.rating === star)?.quantity || 0;

  const getStarPercent = (star: number) =>
    (ratings?.data &&
      ratingStats?.data.find((r) => r.rating === star)?.percentage) ||
    0;

  return {
    ratings,
    isLoadingRatings,
    sortValue,
    setSortValue,
    getStarCount,
    getStarPercent,
    page,
    handlePageChange,
    isUserRated,
  };
}
