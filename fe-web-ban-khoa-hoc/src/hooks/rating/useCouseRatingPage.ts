import usePagination from "@/hooks/pagination/usePagination";
import useRatingByCourseId from "@/hooks/rating/useRatingByCourseId";
import { RatingStats } from "@/type/rating";
import { useMemo, useState } from "react";
import useRatingStatsByCourseId from "./useRatingStatsByCourseId";

export default function useCourseRatingPage() {
  const { page, handlePageChange } = usePagination();
  const [selectedCourseId, setSelectedCourseId] = useState<number | null>(null);
  const [sort, setSort] = useState("desc");

  const { ratingStats, isLoadingRatingStats } = useRatingStatsByCourseId(
    selectedCourseId ?? 0
  );

  const { ratings, isLoadingRatings } = useRatingByCourseId({
    courseId: selectedCourseId ?? 0,
    page,
    limit: 6,
    sort,
  });

  // Rating Stats
  const ratingStatsData = useMemo(() => {
    return [5, 4, 3, 2, 1].map((star: number) => ({
      star,
      quantity:
        ratingStats?.data.find((r: RatingStats) => r.rating === star)
          ?.quantity || 0,
    }));
  }, [ratingStats?.data]);

  // Average Rating
  const averageRating = useMemo(() => {
    return ratingStats?.data
      ? ratingStats?.data.reduce(
          (total: number, r: RatingStats) => total + r.rating * r.quantity,
          0
        ) /
          ratingStats?.data.reduce(
            (total: number, r: RatingStats) => total + r.quantity,
            0
          )
      : 0;
  }, [ratingStats?.data]);

  // Total Ratings
  const totalRatings = useMemo(() => {
    return ratingStats?.data.reduce(
      (total: number, rating: RatingStats) => total + rating.quantity,
      0
    );
  }, [ratingStats?.data]);

  return {
    ratings,
    isLoadingRatings,
    isLoadingRatingStats,
    ratingStatsData,
    averageRating,
    totalRatings,
    page,
    handlePageChange,
    selectedCourseId,
    setSelectedCourseId,
    sort,
    setSort,
  };
}
