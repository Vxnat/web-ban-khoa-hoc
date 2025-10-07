"use client";

import { motion, useAnimation, Variants, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import CourseCard from "@/components/ui/user/card/course-card";
import CategoryCard from "@/components/ui/user/card/category-card";
import Banner from "@/components/ui/user/banner/banner";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import {
  getNewCourses,
  getTopCourses,
  getUserEnrolledCourses,
} from "@/lib/api/courseApi";
import { Course, CoursesResponse } from "@/type/course";
import { Toaster } from "sonner";
import useAllCategories from "@/hooks/category/useAllCategories";
import { SkeletonCourseCard } from "@/components/ui/skeleton/user/skeleton-course-card";
import SkeletonCategoryCard from "@/components/ui/skeleton/user/skeleton-category-card";

// ------------------ Animation Variants ------------------
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

// ------------------ Hook kiểm tra viewport ------------------
function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    const listener = () => setMatches(media.matches);
    listener(); // kiểm tra ngay khi mount
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, [query]);

  return matches;
}

// ------------------ Animated Section Wrapper ------------------
function AnimatedSection({
  children,
  className,
  isDesktop,
}: {
  children: React.ReactNode;
  className?: string;
  isDesktop: boolean;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.2, once: false });
  const controls = useAnimation();

  useEffect(() => {
    if (!isDesktop) {
      // Nếu là mobile => hiển thị luôn, không animation
      controls.start("visible");
      return;
    }
    if (isInView) controls.start("visible");
    else controls.start("hidden");
  }, [isInView, controls, isDesktop]);

  return (
    <motion.section
      ref={ref}
      variants={fadeInUp}
      initial="hidden"
      animate={controls}
      className={className}
    >
      {children}
    </motion.section>
  );
}

// ------------------ Course Section ------------------
function Section({
  title,
  courses,
  isLoading,
  isDesktop,
}: {
  title: string;
  courses: Course[];
  isLoading: boolean;
  isDesktop: boolean;
}) {
  return (
    <AnimatedSection className="my-8" isDesktop={isDesktop}>
      <h2 className="text-xl font-bold mb-4 text-gray-800">{title}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {isLoading
          ? Array.from({ length: 4 }).map((_, i) => (
              <SkeletonCourseCard key={i} />
            ))
          : courses.map((course) => (
              <motion.div
                key={course.id}
                variants={fadeInUp}
                whileHover={isDesktop ? { scale: 1.03 } : {}}
                transition={{ type: "spring", stiffness: 220, damping: 16 }}
              >
                <CourseCard course={course} />
              </motion.div>
            ))}
      </div>
    </AnimatedSection>
  );
}

// ------------------ Home Page ------------------
export default function HomePage() {
  const { data: topCourses, isLoading: isLoadingTopCourses } =
    useQuery<CoursesResponse>({
      queryKey: ["top-courses"],
      queryFn: getTopCourses,
      placeholderData: keepPreviousData,
    });

  const { data: userEnrolledCourses, isLoading: isLoadingUserEnrolledCourses } =
    useQuery<CoursesResponse>({
      queryKey: ["user-enrolled-courses"],
      queryFn: getUserEnrolledCourses,
      placeholderData: keepPreviousData,
    });

  const { data: newCourses, isLoading: isLoadingNewCourses } =
    useQuery<CoursesResponse>({
      queryKey: ["new-courses"],
      queryFn: getNewCourses,
      placeholderData: keepPreviousData,
    });

  const { categories: menu, isLoading: isLoadingMenu } = useAllCategories(8);
  const isDesktop = useMediaQuery("(min-width: 768px)");

  return (
    <div className="max-w-[80%] mx-auto px-4 overflow-hidden">
      <Toaster position="top-right" />

      {/* Banner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <Banner />
      </motion.div>

      {/* Course Sections */}
      <Section
        title="TOP BÁN CHẠY"
        courses={topCourses?.data || []}
        isLoading={isLoadingTopCourses}
        isDesktop
      />
      <Section
        title="HỌC VIÊN ĐĂNG KÝ"
        courses={userEnrolledCourses?.data || []}
        isLoading={isLoadingUserEnrolledCourses}
        isDesktop
      />
      <Section
        title="KHÓA HỌC MỚI RA MẮT"
        courses={newCourses?.data || []}
        isLoading={isLoadingNewCourses}
        isDesktop
      />

      {/* Categories */}
      <AnimatedSection className="my-5" isDesktop={isDesktop}>
        <h2 className="text-xl font-bold mb-4 text-gray-800">
          CHỦ ĐỀ CÓ THỂ BẠN QUAN TÂM
        </h2>
        <div className="flex flex-wrap gap-2">
          {isLoadingMenu
            ? Array.from({ length: 8 }).map((_, i) => (
                <SkeletonCategoryCard key={i} />
              ))
            : menu?.data?.map((cat, i) => <CategoryCard key={i} cat={cat} />)}
        </div>
      </AnimatedSection>
    </div>
  );
}
