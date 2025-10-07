"use client";

import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import {
  ArrowBigLeftDash,
  ArrowBigRightDash,
  CircleCheck,
  CirclePlay,
  PanelRightClose,
  PanelRightOpen,
} from "lucide-react";
import clsx from "clsx";
import { LectureProgressRing } from "@/components/ui/user/progress/lecture-progress-ring";
import CourseReviewTab from "@/components/ui/user/tab/course-review-tab";
import CourseDiscussionTab from "@/components/ui/user/tab/course-discussion-tab";
import { useParams } from "next/navigation";
import { formatSeconds } from "@/utils/FormData";
import dynamic from "next/dynamic";
import useLearnCoursePage from "@/hooks/learn-course/useLearnCoursePage";
import SkeletonLearnCoursePage from "@/components/ui/skeleton/user/skeleton-learn-course-page";
import { withAuth } from "@/components/hoc/withAuth";

const LearnCourseVideoPlayer = dynamic(
  () => import("@/components/ui/user/video/learn-course-video"),
  { ssr: false }
);

function LearnCoursePage() {
  const { id } = useParams();

  const {
    openedSections,
    setOpenedSections,
    currentLectureId,
    setCurrentLectureId,
    showSidebar,
    setShowSidebar,
    showIntro,
    setShowIntro,
    allLectures,
    course,
    isLoading,
    currentLecture,
    currentIndex,
    handlePrev,
    handleNext,
    tab,
    setTab,
  } = useLearnCoursePage({
    id,
  });

  if (isLoading) return <SkeletonLearnCoursePage />;

  return (
    <div className="flex md:flex-row flex-col min-h-screen">
      {/* BÊN TRÁI */}
      <div className="flex-1 px-4 py-6 space-y-6">
        <LearnCourseVideoPlayer
          key={currentLecture?.id}
          id={currentLecture?.progress?.id || 0}
          lecture_id={currentLecture?.id || 0}
          url={currentLecture?.video_url || ""}
          watched_duration={currentLecture?.progress?.watched_duration || 0}
          is_completed={currentLecture?.progress?.is_completed || false}
        />

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            {typeof currentIndex === "number" && currentIndex > 0 && (
              <Button
                variant="outline"
                onClick={handlePrev}
                className="bg-linear-to-l from-[#7F7FD5] via-[#86A8E7] to-[#91EAE4] text-white hover:opacity-80 hover:text-white"
              >
                <ArrowBigLeftDash /> Bài trước
              </Button>
            )}
            {typeof currentIndex === "number" &&
              allLectures &&
              currentIndex < allLectures.length - 1 && (
                <Button
                  variant="outline"
                  onClick={handleNext}
                  className="bg-linear-to-r from-[#7F7FD5] via-[#86A8E7] to-[#91EAE4] text-white hover:opacity-80 hover:text-white"
                >
                  Bài tiếp <ArrowBigRightDash />
                </Button>
              )}
          </div>
          <Button variant="ghost" onClick={() => setShowSidebar((v) => !v)}>
            {showSidebar ? <PanelRightClose /> : <PanelRightOpen />}
          </Button>
        </div>

        {/* Tên bài học */}
        <h3 className="text-xl font-semibold">Bài: {currentLecture?.title}</h3>

        {/* Tabs */}
        <Tabs
          value={tab}
          onValueChange={setTab}
          defaultValue="overview"
          className="mt-4"
        >
          <TabsList className="gap-4">
            <TabsTrigger
              value="overview"
              className="border-none data-[state=active]:bg-linear-to-r from-[#7F7FD5] via-[#86A8E7] to-[#91EAE4] data-[state=active]:text-white"
            >
              Tổng quan
            </TabsTrigger>
            <TabsTrigger
              value="discussion"
              className="border-none data-[state=active]:bg-linear-to-r from-[#7F7FD5] via-[#86A8E7] to-[#91EAE4] data-[state=active]:text-white"
            >
              Thảo luận
            </TabsTrigger>
            <TabsTrigger
              value="review"
              className="border-none data-[state=active]:bg-linear-to-r from-[#7F7FD5] via-[#86A8E7] to-[#91EAE4] data-[state=active]:text-white"
            >
              Đánh giá
            </TabsTrigger>
          </TabsList>
          <TabsContent value="overview">
            <p
              className={`relative text-md text-gray-700 ${
                showIntro
                  ? ""
                  : `line-clamp-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full
                              after:h-6 after:bg-gradient-to-t after:from-white after:to-transparent`
              }`}
            >
              {course?.data.introduction}
            </p>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowIntro(!showIntro)}
            >
              {showIntro ? "Thu gọn" : "Xem thêm"}
            </Button>
          </TabsContent>
          <TabsContent value="discussion">
            {tab === "discussion" && (
              <CourseDiscussionTab courseId={course?.data.id} />
            )}
          </TabsContent>
          <TabsContent value="review">
            {tab === "review" && <CourseReviewTab courseId={course?.data.id} />}
          </TabsContent>
        </Tabs>
      </div>

      {/* BÊN PHẢI */}
      <div
        className={clsx(
          "w-full md:max-w-sm border-l px-4 py-6 overflow-y-auto h-screen bg-white transform transition-transform duration-300 ease-in-out",
          !showSidebar && "hidden"
        )}
      >
        <div className="flex justify-between items-center mb-4">
          <h4 className="text-lg font-semibold">Nội dung khóa học</h4>
          <Button
            variant="ghost"
            size="sm"
            className="hidden md:block"
            onClick={() => setShowSidebar(false)}
          >
            <PanelRightClose />
          </Button>
        </div>

        <Accordion
          type="multiple"
          value={openedSections}
          onValueChange={(values) => setOpenedSections(values)}
        >
          {course?.data.sections.map((section, index) => (
            <AccordionItem key={section.id} value={`section-${section.id}`}>
              <AccordionTrigger className="text-[15px] italic cursor-pointer">
                Chương {index + 1}: {section.title}
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-2">
                  {section.lectures.map((lecture, index) => {
                    const isCurrent = lecture.id === currentLectureId;

                    return (
                      <div
                        key={lecture.id}
                        className={clsx(
                          "flex justify-between items-center p-2 rounded transition cursor-pointer",
                          isCurrent ? "bg-[#99f2c8]" : "hover:bg-gray-100"
                        )}
                        onClick={() => setCurrentLectureId(lecture.id)}
                      >
                        <div className="flex items-center gap-2 ">
                          {lecture?.progress?.is_completed ? (
                            <CircleCheck size={16} className="text-[#07bd07]" />
                          ) : lecture?.progress &&
                            lecture?.progress?.watched_duration > 0 ? (
                            <LectureProgressRing
                              progress={
                                (lecture?.progress?.watched_duration /
                                  lecture.duration) *
                                100
                              }
                            />
                          ) : (
                            <CirclePlay size={16} className="text-[#6dd5ed]" />
                          )}

                          <span className="text-sm">
                            Bài {index + 1}: {lecture.title}
                          </span>
                        </div>
                        <span className="text-xs text-gray-500">
                          {formatSeconds(lecture.duration)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
}

export default withAuth(LearnCoursePage);
