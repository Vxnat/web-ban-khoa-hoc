import { checkUserReviewedCourse } from "@/lib/api/ratingApi";
import { isUserRatedResponse } from "@/type/rating";
import { useQuery } from "@tanstack/react-query";

export default function useCheckUserRatedCourse({
  courseId,
}: {
  courseId: number;
}) {
  const { data: isUserRated } = useQuery<isUserRatedResponse>({
    queryKey: ["checkUserRated", courseId],
    queryFn: () => checkUserReviewedCourse(courseId),
    enabled: !!courseId,
  });

  return {
    isUserRated,
  };
}
