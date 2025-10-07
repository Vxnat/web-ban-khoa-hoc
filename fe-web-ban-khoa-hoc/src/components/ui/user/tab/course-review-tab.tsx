import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import ReviewCard from "@/components/ui/user/card/review-card";
import { Star } from "lucide-react";
import Pagination from "../../pagination";
import Spinner from "../../spinner";
import useReviewTab from "@/hooks/learn-course/useReviewTab";
import ReviewDialog from "../dialog/review-dialog";
import { useEffect } from "react";

export default function CourseReviewTab({
  courseId,
}: {
  courseId: number | undefined;
}) {
  const {
    ratings,
    isUserRated,
    isLoadingRatings,
    sortValue,
    setSortValue,
    getStarCount,
    getStarPercent,
    page,
    handlePageChange,
  } = useReviewTab({ courseId });

  if (isLoadingRatings) return <Spinner center />;

  return (
    <div className="space-y-6 mt-4">
      {/* Tổng điểm và phân phối sao */}
      <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
        {/* Trung bình sao */}
        <div className=" flex items-center flex-col justify-center w-full md:block md:w-auto md:text-center">
          <p className="text-5xl font-bold text-yellow-500">
            {Math.round(ratings?.average_rating ?? 0).toFixed(1)}
          </p>
          <p className="text-sm text-gray-500">
            Trung bình từ {ratings?.total} đánh giá
          </p>
        </div>

        {/* Phân phối số sao */}
        <div className="flex-1 space-y-1 w-full max-w-md">
          {[5, 4, 3, 2, 1].map((star) => (
            <div key={star} className="flex items-center gap-2">
              <span className="flex text-sm gap-1 text-yellow-500">
                {Array.from({ length: star }, (_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </span>
              <div className="flex-1 bg-gray-200 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-yellow-400 h-full"
                  style={{ width: `${getStarPercent(star)}%` }}
                ></div>
              </div>
              <span className="text-xs text-gray-500 w-8 text-right">
                ( {getStarCount(star)} )
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bộ lọc sắp xếp */}
      <div className="flex items-center gap-2 mt-4">
        <Label className="text-sm">Sắp xếp:</Label>
        <Select
          value={sortValue}
          onValueChange={(value) => {
            setSortValue(value);
            handlePageChange(1);
          }}
        >
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Sắp xếp theo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tất cả</SelectItem>
            <SelectItem value="desc">Sao từ cao đến thấp</SelectItem>
            <SelectItem value="asc">Sao từ thấp đến cao</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Viết đánh giá (Nếu chưa đánh giá) */}
      {!isUserRated?.data && <ReviewDialog courseId={courseId ?? 0} />}

      {/* Danh sách đánh giá */}
      <div className="space-y-4">
        {ratings?.data && ratings.data.length > 0 ? (
          ratings?.data.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))
        ) : (
          <p className="text-sm text-gray-500 text-center">
            Không có đánh giá nào.
          </p>
        )}

        <Pagination
          currentPage={page}
          totalPages={ratings?.totalPages || 1}
          onClick={handlePageChange}
        />
      </div>
    </div>
  );
}
