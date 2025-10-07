import { getCategories } from "@/lib/api/categoryApi";
import { CategoryResponse } from "@/type/category";
import { keepPreviousData, useQuery } from "@tanstack/react-query";

export default function useAllCategories(limit?: Number) {
  const { data: categories, isLoading } = useQuery<CategoryResponse>({
    queryKey: ["all-categories", limit],
    queryFn: () => getCategories(limit),
    placeholderData: keepPreviousData,
    throwOnError: true,
  });

  return {
    categories,
    isLoading,
  };
}
