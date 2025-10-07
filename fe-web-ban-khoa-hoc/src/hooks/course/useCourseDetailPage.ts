import { useState } from "react";
import { keepPreviousData, useMutation, useQuery } from "@tanstack/react-query";
import { getCourseDetail, getRelatedCourses } from "@/lib/api/courseApi";
import { CourseDetailResponse, CoursesResponse } from "@/type/course";
import { getRelatedCategories } from "@/lib/api/categoryApi";
import { CategoryResponse } from "@/type/category";
import usePagination from "@/hooks/pagination/usePagination";
import { applyDiscountCode } from "@/lib/api/discountCodeApi";
import useRatingByCourseId from "../rating/useRatingByCourseId";

export default function useCourseDetailPage({ slug }: { slug: string }) {
  const [showIntro, setShowIntro] = useState(false);
  const [code, setCode] = useState("");
  const [discountId, setDiscountId] = useState<number | null>(null);
  const { page, handlePageChange } = usePagination();

  // Course Detail
  const { data: courseDetail, isLoading } = useQuery<CourseDetailResponse>({
    queryKey: ["course-detail", slug],
    queryFn: () => getCourseDetail(slug),
    placeholderData: keepPreviousData,
  });

  // Related Categories
  const { data: relatedCategories, isLoading: isLoadingRelatedCategories } =
    useQuery<CategoryResponse>({
      queryKey: ["related-categories", courseDetail?.data.category_id],
      queryFn: () => getRelatedCategories(courseDetail?.data.category_id ?? 0),
      placeholderData: keepPreviousData,
      enabled: !!courseDetail?.data.category_id,
    });

  // Related Courses
  const { data: relatedCourses, isLoading: isLoadingRelatedCourses } =
    useQuery<CoursesResponse>({
      queryKey: ["related-courses", courseDetail?.data.category_id],
      queryFn: () =>
        getRelatedCourses(
          courseDetail?.data.id ?? 0,
          courseDetail?.data.category_id ?? 0
        ),
      placeholderData: keepPreviousData,
      enabled: !!courseDetail?.data.category_id && !!courseDetail?.data.id,
    });

  // Rating
  const { ratings, isLoadingRatings } = useRatingByCourseId({
    courseId: courseDetail?.data.id ?? 0,
    page,
  });

  // Discount
  const {
    mutate: applyDiscount,
    data: discountData,
    isPending: isLoadingDiscount,
  } = useMutation({
    mutationFn: () =>
      applyDiscountCode({
        code: code,
        courseId: courseDetail?.data.id ?? 0,
      }),
    onSuccess: (data) => {
      setDiscountId(data.data.id);
    },
  });

  return {
    showIntro,
    setShowIntro,
    code,
    setCode,
    discountId,
    setDiscountId,
    courseDetail,
    isLoading,
    relatedCategories,
    isLoadingRelatedCategories,
    relatedCourses,
    isLoadingRelatedCourses,
    ratings,
    isLoadingRatings,
    page,
    handlePageChange,
    applyDiscount,
    discountData,
    isLoadingDiscount,
  };
}
