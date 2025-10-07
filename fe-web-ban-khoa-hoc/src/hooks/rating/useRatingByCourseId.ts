import { getRatingsByCourseId } from "@/lib/api/ratingApi";
import { RatingResponse } from "@/type/rating";
import { keepPreviousData, useQuery } from "@tanstack/react-query";

export default function useRatingByCourseId({
  courseId,
  page,
  limit,
  sort,
}: {
  courseId: number;
  page: number;
  limit?: number;
  sort?: string;
}) {
  const { data: ratings, isLoading: isLoadingRatings } =
    useQuery<RatingResponse>({
      queryKey: ["ratings", courseId, page, sort],
      queryFn: () =>
        getRatingsByCourseId({
          limit: limit ?? 3,
          page,
          courseId: courseId,
          sort,
        }),
      placeholderData: keepPreviousData,
      enabled: !!courseId,
    });

  return {
    ratings,
    isLoadingRatings,
  };
}
