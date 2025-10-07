import { Input } from "../../input";
import { FavoriteCourseCard } from "../card/favorite-course-card";
import Pagination from "../../pagination";
import useCourseFavoriteTab from "@/hooks/course-favorite/useCourseFavoriteTab";
import SkeletonFavoriteCourseCard from "../../skeleton/user/skeleton-favorite-course-card";
import React from "react";

export default function CourseFavoriteTab() {
  const {
    favoriteCourses,
    isLoadingFavoriteCourses,
    page,
    handlePageChange,
    keyword,
    setKeyword,
  } = useCourseFavoriteTab();

  return (
    <div className="mb-4 space-y-4">
      <Input
        type="text"
        placeholder="Tìm khóa học yêu thích..."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        className="w-full md:w-96"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoadingFavoriteCourses
          ? Array.from({ length: 3 }).map((_, i) => (
              <SkeletonFavoriteCourseCard key={i} />
            ))
          : favoriteCourses?.data && (
              <React.Fragment>
                {favoriteCourses?.data.map((fc) => (
                  <FavoriteCourseCard key={fc.id} course={fc} />
                ))}
              </React.Fragment>
            )}
      </div>
      {!isLoadingFavoriteCourses && !favoriteCourses?.data.length && (
        <div className="text-center text-sm text-gray-500">Danh sách trống</div>
      )}
      <Pagination
        currentPage={page}
        totalPages={favoriteCourses?.totalPages || 1}
        onClick={handlePageChange}
      />
    </div>
  );
}
