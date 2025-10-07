import { getRatingStatsByCourseId } from "@/lib/api/ratingApi";
import { RatingStatsResponse } from "@/type/rating";
import { keepPreviousData, useQuery } from "@tanstack/react-query";

export default function useRatingStatsByCourseId(courseId: number) {
  const { data: ratingStats, isLoading: isLoadingRatingStats } =
    useQuery<RatingStatsResponse>({
      queryKey: ["rating-stats", courseId],
      queryFn: () => getRatingStatsByCourseId(courseId ?? 0),
      enabled: !!courseId,
      placeholderData: keepPreviousData,
    });

  return { ratingStats, isLoadingRatingStats };
}
