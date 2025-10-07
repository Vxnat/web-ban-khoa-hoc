"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { use } from "react";
import { Toaster } from "sonner";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import courseImg from "@/public/img/course.webp";
import { Section } from "@/type/section";
import LazyVideo from "@/components/ui/admin/video/lazy-video";
import Spinner from "@/components/ui/spinner";
import { CourseReasonDialog } from "@/components/ui/admin/dialog/course-reason-dialog";
import useCourseReviewPage from "@/hooks/course/useCourseReviewPage";
import SkeletonCourseReviewPage from "@/components/ui/skeleton/admin/skeleton-course-review-page";

export default function CourseReviewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const {
    courseContent,
    isLoadingCourseContent,
    isApproving,
    isRejecting,
    isBlocking,
    isUnblocking,
    mode,
    setMode,
    courseId,
    setCourseId,
    handleApproveCourse,
    handleRejectCourse,
    handleBlockCourse,
    handleUnBlockCourse,
  } = useCourseReviewPage({ id: Number(id) });

  if (isLoadingCourseContent) return <SkeletonCourseReviewPage />;

  return (
    <div className="p-6 space-y-6">
      <Toaster position="top-right" />
      <div className=" sticky top-0 z-10 w-full  flex items-center justify-between">
        <h1 className="text-xl font-semibold">👁️ Xem chi tiết khóa học</h1>
        <div className="flex gap-3">
          {/* Nếu là pending thì duyệt hoặc từ chối */}
          {courseContent?.data.status === "pending" && (
            <>
              <Button onClick={handleApproveCourse} disabled={isApproving}>
                {isApproving && <Spinner />}✅ Duyệt
              </Button>
              <Button
                variant="destructive"
                onClick={() => {
                  setMode("reject");
                  setCourseId(Number(id));
                }}
              >
                ❌ Từ chối
              </Button>
            </>
          )}
          {/* Nếu là approved thì có thể chặn */}
          {courseContent?.data.status === "approved" && (
            <Button
              variant="outline"
              onClick={() => {
                setMode("block");
                setCourseId(Number(id));
              }}
            >
              🚫 Chặn
            </Button>
          )}
          {/* Nếu là blocked thì có thể mở khóa */}
          {courseContent?.data.status === "blocked" && (
            <Button
              variant="outline"
              onClick={handleUnBlockCourse}
              disabled={isUnblocking}
            >
              {isUnblocking && <Spinner />}
              🔓 Mở khóa
            </Button>
          )}
        </div>
      </div>

      <Card className="w-fit">
        <CardHeader>
          <CardTitle>{courseContent?.data.title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Image
            src={courseContent?.data.thumbnail || courseImg}
            alt="Thumbnail"
            width={800}
            height={400}
            className="rounded border"
          />
          <p className="text-muted-foreground text-sm">
            {courseContent?.data.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {courseContent?.data.benefits &&
              JSON.parse(courseContent?.data.benefits || "[]").map(
                (b: any, i: number) => (
                  <Badge key={i} variant="outline">
                    {b}
                  </Badge>
                )
              )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>📚 Nội dung khóa học</CardTitle>
        </CardHeader>
        <CardContent>
          <Accordion type="multiple" className="w-full">
            {courseContent?.data.sections?.map((section: Section) => (
              <AccordionItem key={section.id} value={`section-${section.id}`}>
                <AccordionTrigger>{section.title}</AccordionTrigger>
                <AccordionContent className="space-y-2 pl-2">
                  {section?.lectures?.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                      Chưa có bài giảng
                    </p>
                  ) : (
                    section?.lectures?.map((lec: any) => (
                      <div key={lec.id} className="text-sm space-y-2">
                        <p>
                          📄 {lec.title}{" "}
                          {lec.preview_allowed && "(🎬 Xem trước)"}
                        </p>
                        {lec.video_url && <LazyVideo src={lec.video_url} />}
                      </div>
                    ))
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>

      {/* Reason Course Dialog */}
      <CourseReasonDialog
        courseId={courseId}
        setCourseId={setCourseId}
        onSubmit={mode === "block" ? handleBlockCourse : handleRejectCourse}
        loading={mode === "block" ? isBlocking : isRejecting}
      />
    </div>
  );
}
