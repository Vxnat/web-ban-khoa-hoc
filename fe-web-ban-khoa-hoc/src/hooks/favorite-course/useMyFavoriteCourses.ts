import { getMyFavoriteCourses } from "@/lib/api/favoriteCourseApi";
import { FavoriteCoursesResponse } from "@/type/favorite-course";
import { keepPreviousData, useQuery } from "@tanstack/react-query";

export default function useMyFavoriteCourses({
  limit,
  page,
  keyword,
}: {
  limit: number;
  page: number;
  keyword: string;
}) {
  const { data: favoriteCourses, isLoading } =
    useQuery<FavoriteCoursesResponse>({
      queryKey: ["favorite-courses", page, keyword],
      queryFn: () =>
        getMyFavoriteCourses({
          limit,
          page,
          keyword,
        }),
      placeholderData: keepPreviousData,
    });

  return {
    favoriteCourses,
    isLoading,
  };
}
