import { useEffect, useMemo, useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getCourseContent } from "@/lib/api/courseApi";
import { CourseDetailResponse } from "@/type/course";
import { ParamValue } from "next/dist/server/request/params";
import { useRouter } from "next/navigation";

export default function useLearnCoursePage({ id }: { id: ParamValue }) {
  const router = useRouter();
  const [openedSections, setOpenedSections] = useState<string[]>([]);
  const [currentLectureId, setCurrentLectureId] = useState<number>(0);
  const [tab, setTab] = useState("overview");
  const [showSidebar, setShowSidebar] = useState(true);
  const [showIntro, setShowIntro] = useState(false);

  // Convert id to number safely
  const courseId = Array.isArray(id) ? Number(id[0]) : Number(id);

  const {
    data: course,
    isLoading,
    isError,
  } = useQuery<CourseDetailResponse>({
    queryKey: ["course-content", courseId],
    queryFn: () => getCourseContent(courseId),
    placeholderData: keepPreviousData,
    refetchOnWindowFocus: false, // Không refetch khi focus lại cửa sổ
  });

  // Tất cả bài học
  const allLectures = useMemo(() => {
    return course?.data.sections?.flatMap((s) =>
      s.lectures.map((lec) => ({ ...lec, sectionId: s.id }))
    );
  }, [course]);

  // Bài học hien tại
  const currentLecture = useMemo(() => {
    return allLectures?.find((lec) => lec.id === currentLectureId);
  }, [currentLectureId, allLectures]);

  // Index bài học hien tại
  const currentIndex = useMemo(() => {
    return allLectures?.findIndex((lec) => lec.id === currentLectureId);
  }, [currentLectureId, allLectures]);

  useEffect(() => {
    // Mở section chứa bài học này
    const sectionId = allLectures?.find(
      (lec) => lec.id === currentLectureId
    )?.sectionId;
    if (sectionId) {
      const key = `section-${sectionId}`;
      if (!openedSections.includes(key))
        setOpenedSections((prev) => [...prev, key]);
    }
  }, [currentLectureId, allLectures]);

  useEffect(() => {
    // Chọn bài học đã xem lần cuối trước đó hoặc bài học đầu tiên
    if (allLectures) {
      const sortedByLastWatched = [...allLectures].sort(
        (a, b) =>
          new Date(b.progress?.last_watched_at).getTime() -
          new Date(a.progress?.last_watched_at).getTime()
      );

      let lastWatchedLectureId = sortedByLastWatched[0]?.id;
      if (!lastWatchedLectureId) lastWatchedLectureId = allLectures[0].id;

      setCurrentLectureId(lastWatchedLectureId);
    }
  }, [allLectures]);

  // Bai hoc truoc do
  const handlePrev = () => {
    if (typeof currentIndex === "number" && currentIndex > 0 && allLectures) {
      setCurrentLectureId(allLectures[currentIndex - 1].id);
    }
  };

  // Bai hoc tiep theo
  const handleNext = () => {
    if (typeof currentIndex === "number" && allLectures) {
      if (currentIndex < allLectures.length - 1)
        setCurrentLectureId(allLectures[currentIndex + 1].id);
    }
  };

  useEffect(() => {
    if (isError) router.push("/");
  }, [isError]);

  return {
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
  };
}
