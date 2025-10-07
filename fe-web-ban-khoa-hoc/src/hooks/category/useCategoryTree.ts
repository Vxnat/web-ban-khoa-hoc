import { getCategoriesTree } from "@/lib/api/categoryApi";
import { CategoryResponse } from "@/type/category";
import { keepPreviousData, useQuery } from "@tanstack/react-query";

export default function useCategoryTree() {
  const {
    data: menu,
    isLoading,
    error,
  } = useQuery<CategoryResponse>({
    queryKey: ["category-tree"],
    queryFn: getCategoriesTree,
    placeholderData: keepPreviousData,
    throwOnError: true,
  });

  return {
    menu,
    isLoading,
    error,
  };
}
