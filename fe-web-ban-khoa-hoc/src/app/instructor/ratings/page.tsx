"use client";

import ReviewCard from "@/components/ui/instructor/card/review-card";
import { CourseSelect } from "@/components/ui/instructor/course-select/course-select";
import Pagination from "@/components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import SkeletonRatingStats from "@/components/ui/skeleton/instructor/skeleton-rating-stats";
import SkeletonReviewCard from "@/components/ui/skeleton/instructor/skeleton-review-card";
import useCourseRatingPage from "@/hooks/rating/useCouseRatingPage";
import { Rating } from "@/type/rating";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function CourseRatingsPage() {
  const {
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
  } = useCourseRatingPage();

  return (
    <div className="p-4 space-y-6">
      <h1 className="text-xl font-semibold">⭐ Đánh giá từ học viên</h1>

      <div className="flex flex-wrap gap-4 items-center">
        <CourseSelect
          value={selectedCourseId}
          onCourseSelect={(id: number) => {
            setSelectedCourseId(id);
            handlePageChange(1);
          }}
        />
        <Select
          value={sort}
          onValueChange={(val) => {
            setSort(val);
            handlePageChange(1);
          }}
        >
          <SelectTrigger
            className={`md:w-48 w-full ${!selectedCourseId && "hidden"}`}
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="desc">Sao cao nhất</SelectItem>
            <SelectItem value="asc">Sao thấp nhất</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {selectedCourseId &&
        (isLoadingRatingStats ? (
          <SkeletonRatingStats />
        ) : (
          <div className="text-sm text-muted-foreground space-y-4">
            <div className="text-[15px]">
              ⭐ Trung bình: <strong>{averageRating.toFixed(1)}</strong> / 5 từ{" "}
              {totalRatings} đánh giá
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={ratingStatsData} layout="vertical">
                <XAxis type="number" allowDecimals={false} hide />
                <YAxis
                  type="category"
                  dataKey="star"
                  width={40}
                  tickFormatter={(val) => `${val}⭐`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#ffffff",
                    color: "#111827",
                    border: "1px solid #e5e7eb",
                    borderRadius: "0.5rem",
                  }}
                  formatter={(value) => `${value} đánh giá`}
                />
                <Bar
                  dataKey="quantity"
                  name="Đánh giá"
                  fill="#facc15"
                  radius={[0, 6, 6, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ))}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {isLoadingRatings
          ? Array.from({ length: 3 }).map((_, i) => (
              <SkeletonReviewCard key={i} />
            ))
          : ratings?.data.map((rating: Rating) => (
              <ReviewCard key={rating.id} rating={rating} />
            ))}
      </div>

      <Pagination
        currentPage={page}
        totalPages={ratings?.totalPages || 1}
        onClick={handlePageChange}
      />
    </div>
  );
}
