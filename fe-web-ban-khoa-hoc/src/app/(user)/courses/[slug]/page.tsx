"use client";

import React, { use } from "react";
import { Button } from "@/components/ui/button";
import { Star, Clapperboard, ClockFading, BookOpen } from "lucide-react";
import Image from "next/image";
import courseImg from "@/public/img/course.webp";
import Link from "next/link";
import CategoryCard from "@/components/ui/user/card/category-card";
import RelatedCourseCard from "@/components/ui/user/card/related-course-card";
import ReviewCard from "@/components/ui/user/card/review-card";
import { Input } from "@/components/ui/input";
import FavoriteButton from "@/components/ui/favorite-button";
import CourseContent from "@/components/ui/user/course-content/course-content";
import { formatCurrency, formatSeconds, getPercentage } from "@/utils/FormData";
import useCourseDetail from "@/hooks/course/useCourseDetail";
import { Toaster } from "sonner";
import Spinner from "@/components/ui/spinner";
import Pagination from "@/components/ui/pagination";
import useCourseDetailPage from "@/hooks/course/useCourseDetailPage";
import SkeletonCourseDetailPage from "@/components/ui/skeleton/user/skeleton-course-detail-page";
import SkeletonCategoryCard from "@/components/ui/skeleton/user/skeleton-category-card";
import SkeletonRelatedCourseCard from "@/components/ui/skeleton/user/skeleton-related-course-card";
import SkeletonReviewCard from "@/components/ui/skeleton/user/skeleton-review-card";
import { motion } from "framer-motion";

export default function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const {
    showIntro,
    setShowIntro,
    code,
    setCode,
    discountId,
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
  } = useCourseDetailPage({
    slug,
  });

  const { status, handleAction } = useCourseDetail({
    courseId: courseDetail?.data.id ?? 0,
    courseStatus: {
      is_favorite_course: courseDetail?.data.is_favorite_course ?? false,
      is_cart_item: courseDetail?.data.is_cart_item ?? false,
      is_course_enrollment: courseDetail?.data.is_course_enrollment ?? false,
    },
  });

  if (isLoading) return <SkeletonCourseDetailPage />;

  return (
    <div>
      <Toaster position="top-right" />
      {/* Hero Section */}
      <div className="w-full bg-gradient-to-r from-[#2193b0] via-[#79CBCA] to-[#6dd5ed]">
        <span className="max-w-6xl mx-auto py-10 px-4 flex flex-col md:flex-row gap-6 mb-8 ">
          <div className="flex-1 space-y-6">
            <h1 className="text-4xl font-bold mb-2 text-white">
              {courseDetail?.data.title}
            </h1>
            <p className="text-gray-200 mb-2 line-clamp-3">
              {courseDetail?.data.description}
            </p>
            <p className="font-medium space-x-2">
              <span className="text-gray-100">Giảng viên:</span>
              <Link
                href={`/teacher/${courseDetail?.data.instructor.id}`}
                className="text-white underline"
              >
                {courseDetail?.data.instructor.name}
              </Link>
            </p>
          </div>
          <div className="relative md:w-[400px] h-[220px]">
            <Image
              src={courseDetail?.data.thumbnail || courseImg}
              alt="Course Image"
              fill
              className="rounded-lg object-cover"
            />
          </div>
        </span>
      </div>

      <div className="max-w-6xl mx-auto px-4 flex flex-col-reverse lg:flex-row gap-6">
        {/* Left Content */}
        <div className="flex-1 space-y-6">
          {/* Benefits */}
          <div className="border border-gray-100 rounded-lg p-4 shadow">
            <h2 className="text-lg font-semibold mb-2">Bạn sẽ học được:</h2>
            <ul className="list-disc list-inside text-sm text-gray-700">
              {(
                JSON.parse(courseDetail?.data.benefits || "[]") as string[]
              ).map((b, idx) => (
                <li key={idx}>{b}</li>
              ))}
            </ul>
          </div>

          {/* Introduction */}
          <div className="border border-gray-100 rounded-lg p-4 shadow">
            <h2 className="text-lg font-semibold mb-2">Giới thiệu khóa học:</h2>
            <p
              className={`relative text-sm text-gray-700 ${
                showIntro
                  ? ""
                  : `line-clamp-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full
                  after:h-6 after:bg-gradient-to-t after:from-white after:to-transparent`
              }`}
            >
              {courseDetail?.data.introduction}
            </p>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowIntro(!showIntro)}
            >
              {showIntro ? "Thu gọn" : "Xem thêm"}
            </Button>
          </div>

          {/* Course Content */}
          {courseDetail?.data && <CourseContent course={courseDetail.data} />}

          {/* Related Categories */}
          <div>
            <h2 className="text-lg font-semibold mb-2">Chủ đề liên quan:</h2>

            <div className="flex flex-wrap gap-2">
              {isLoadingRelatedCategories
                ? Array.from({ length: 4 }).map((_, i) => (
                    <SkeletonCategoryCard key={i} />
                  ))
                : relatedCategories?.data &&
                  relatedCategories?.data.length > 0 &&
                  relatedCategories?.data.map((cat, i) => (
                    <CategoryCard key={i} cat={cat} />
                  ))}
            </div>
          </div>

          {/* Related Courses */}
          <div>
            <h2 className="text-lg font-semibold mb-2">Khóa học liên quan:</h2>
            <div className="flex flex-col gap-2">
              {isLoadingRelatedCourses
                ? Array.from({ length: 3 }).map((_, i) => (
                    <SkeletonRelatedCourseCard key={i} />
                  ))
                : relatedCourses?.data &&
                  relatedCourses?.data.length > 0 &&
                  relatedCourses?.data.map((rel, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ scale: 1.02 }}
                      transition={{
                        type: "spring",
                        stiffness: 240,
                        damping: 14,
                      }}
                    >
                      <RelatedCourseCard course={rel} />
                    </motion.div>
                  ))}
            </div>
          </div>

          {/* Ratings */}
          <div>
            <h2 className="text-lg font-semibold mb-2">Đánh giá khóa học:</h2>
            <React.Fragment>
              <div className="flex items-center gap-2 mb-2">
                <Star className="text-yellow-500 fill-yellow-500" size={20} />
                <span className="text-xl font-bold">
                  {Math.ceil(ratings?.average_rating ?? 0).toFixed(1)}
                </span>
                <span className="text-gray-500">
                  ( {ratings?.total} đánh giá )
                </span>
              </div>
              <div className="space-y-3">
                {isLoadingRatings
                  ? Array.from({ length: 3 }).map((_, i) => (
                      <SkeletonReviewCard key={i} />
                    ))
                  : ratings?.data &&
                    ratings.data.length > 0 && (
                      <React.Fragment>
                        {ratings?.data.map((n) => (
                          <ReviewCard key={n.id} review={n} />
                        ))}
                        <Pagination
                          currentPage={page}
                          totalPages={ratings?.totalPages ?? 1}
                          onClick={handlePageChange}
                        />
                      </React.Fragment>
                    )}
              </div>
            </React.Fragment>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-full md:w-[400px] md:sticky top-30 h-fit border border-gray-100 rounded-lg p-4 space-y-4 bg-white shadow-sm">
          <div>
            {courseDetail?.data.discounted_price ? (
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2">
                  <p className="line-through text-gray-400 text-sm">
                    {formatCurrency(courseDetail?.data.original_price ?? 0)}
                  </p>
                  <p className="text-2xl font-bold text-red-600">
                    {formatCurrency(courseDetail?.data.discounted_price ?? 0)}
                  </p>
                </span>
                <p className="text-sm text-green-600 font-medium">
                  Tiết kiệm{" "}
                  {getPercentage(
                    courseDetail?.data.original_price ?? 0,
                    courseDetail?.data.discounted_price ?? 0
                  )}
                  %
                </p>
              </div>
            ) : (
              <p className="text-2xl font-bold text-red-600">
                {formatCurrency(courseDetail?.data.original_price ?? 0)}
              </p>
            )}
          </div>
          <span className="flex gap-2" onClick={handleAction}>
            {status?.is_course_enrollment ? (
              <Button
                size="sm"
                className="flex-1 bg-linear-to-r from-[#4AC29A] to-[#30E8BF] hover:opacity-80"
                data-id={courseDetail?.data.id}
                data-action="study"
              >
                Vào học
              </Button>
            ) : status?.is_cart_item ? (
              <Button
                size="sm"
                className="flex-1 bg-linear-to-r from-[#6243ff] to-[#20BDFF] hover:opacity-80"
                data-id={courseDetail?.data.id}
                data-action="remove-cart"
              >
                Đang trong giỏ hàng
              </Button>
            ) : (
              <Button
                size="sm"
                className="flex-1 bg-linear-to-r from-[#f857a6] to-[#ff5858] hover:opacity-80"
                data-id={courseDetail?.data.id}
                data-action="add-cart"
                data-discount={discountId}
              >
                Thêm vào giỏ hàng
              </Button>
            )}
            <FavoriteButton
              courseId={courseDetail?.data.id ?? 0}
              isFavorite={status?.is_favorite_course}
            />
          </span>
          <span className="space-y-3">
            <p className="text-sm flex gap-2">
              <Clapperboard size={16} /> Thời lượng khóa học:
              <span className="font-semibold">
                {formatSeconds(
                  courseDetail?.data.sections
                    ? courseDetail.data.sections.reduce(
                        (total, section) =>
                          total +
                          section.lectures.reduce(
                            (sum, lecture) => sum + lecture.duration,
                            0
                          ),
                        0
                      )
                    : 0
                )}
              </span>
            </p>
            <p className="text-sm flex gap-2">
              <BookOpen size={16} /> Giáo trình:
              <span className="font-semibold">
                {courseDetail?.data.sections.reduce(
                  (sum, s) => sum + s.lectures.length,
                  0
                )}{" "}
                bài giảng
              </span>
            </p>
            <p className="text-sm flex gap-2">
              <ClockFading size={16} /> Sở hữu khóa học trọn đời
            </p>
          </span>
          <div className="space-y-2 mt-3">
            <Input
              type="text"
              placeholder="Nhập mã giảm giá"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
            {discountData && (
              <p className="text-sm text-green-600 font-medium">
                Mã giảm giá : {code} - {formatCurrency(discountData.data.value)}{" "}
                - Hãy thêm vô giỏ hàng ngay
              </p>
            )}
            <Button
              variant="default"
              className="w-full bg-linear-to-r from-[#24C6DC] to-[#6d64cf] hover:opacity-80"
              onClick={() => applyDiscount()}
              disabled={isLoadingDiscount || !code}
            >
              {isLoadingDiscount && <Spinner />} Áp dụng
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
