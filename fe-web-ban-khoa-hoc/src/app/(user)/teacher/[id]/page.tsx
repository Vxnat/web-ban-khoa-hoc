"use client";
import React, { use } from "react";
import Image from "next/image";
import avatarImg from "@/public/img/user.avif";
import videoImg from "@/public/img/video.png";
import TeacherCourseCard from "@/components/ui/user/card/teacher-course-card";
import Pagination from "@/components/ui/pagination";
import { Toaster } from "sonner";
import VideoPlayer from "@/components/ui/user/video/course-video-player";
import useTeacherPage from "@/hooks/teacher/useTeacherPage";
import SkeletonTeacherCourseCard from "@/components/ui/skeleton/user/skeleton-teacher-course-card";
import SkeletonTeacherPage from "@/components/ui/skeleton/user/skeleton-teacher-page";
export default function TeacherPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  const {
    instructor,
    isLoadingInstructor,
    courses,
    isLoadingCourses,
    page,
    handlePageChange,
  } = useTeacherPage({
    id,
  });

  if (isLoadingInstructor) return <SkeletonTeacherPage />;

  return (
    <div className="w-full">
      <Toaster position="top-right" />
      {/* Hero Section */}
      <div className="mb-10 bg-gradient-to-r from-[#66ddb5]  to-[#BDFFF3]">
        <span className="max-w-6xl mx-auto py-10 px-4 flex flex-col md:flex-row gap-6 items-center">
          <div className="relative w-32 h-32">
            <Image
              src={instructor?.data.avatar_url || avatarImg}
              alt="avatar"
              fill
              className="rounded-full object-cover"
            />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white text-center md:text-left">
              {instructor?.data.name}
            </h1>
            <p className="text-gray-500">Giảng viên</p>
          </div>
        </span>
      </div>

      {/* Intro Section */}
      <div className="max-w-6xl mx-auto py-2 px-4 flex flex-col lg:flex-row gap-8 mb-10">
        <div className="flex-1">
          <h2 className="text-lg font-semibold mb-2">Giới thiệu</h2>
          <p className="text-sm text-gray-700">{instructor?.data.bio}</p>
        </div>
        <div className="flex-1 aspect-video">
          {instructor?.data.intro_video_url ? (
            <VideoPlayer url={instructor?.data.intro_video_url} />
          ) : (
            <div className="relative w-full h-full">
              <Image src={videoImg} alt="avatar" fill className="rounded-md" />
            </div>
          )}
        </div>
      </div>

      {/* Courses Section */}
      <div className="max-w-6xl mx-auto py-2 px-4">
        <h2 className="text-lg font-semibold mb-4">Khóa học đang mở</h2>
        <div className="space-y-4">
          {isLoadingCourses ? (
            Array.from({ length: 4 }).map((_, i) => (
              <SkeletonTeacherCourseCard key={i} />
            ))
          ) : courses?.data && courses?.data.length > 0 ? (
            courses?.data.map((course, i) => (
              <TeacherCourseCard key={i} course={course} />
            ))
          ) : (
            <p className="text-sm text-gray-700">Danh sách trống</p>
          )}

          <Pagination
            currentPage={page}
            totalPages={courses?.totalPages || 1}
            onClick={handlePageChange}
          />
        </div>
      </div>
    </div>
  );
}
