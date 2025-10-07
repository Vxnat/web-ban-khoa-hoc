import { Instructor } from "./instructor";
import { Section } from "./section";

type Course = {
  id: number;
  title: string;
  slug: string;
  description: string;
  instructor: string;
  benefits: string;
  introduction: string;
  thumbnail: string;
  promo_video_url: string;
  original_price: number;
  discounted_price: number;
  average_rating: number;
  total_lectures: number;
  total_durations: number;
  is_favorite_course: boolean;
  is_cart_item: boolean;
  is_course_enrollment: boolean;
};

type CourseDetail = {
  id: number;
  title: string;
  description: string;
  status: string;
  instructor: Instructor;
  benefits: string;
  introduction: string;
  thumbnail: string;
  original_price: number;
  discounted_price: number;
  created_at: string;
  is_favorite_course: boolean;
  is_cart_item: boolean;
  is_course_enrollment: boolean;
  category_id: number;
  sections: Section[];
};

type CoursesResponse = {
  data: Course[];
};

type CourseInstructorResponse = {
  data: Course[];
  total: number;
  totalPages: number;
};

type CourseDetailResponse = {
  data: CourseDetail;
};

type EnrolledCourse = {
  id: number;
  title: string;
  teacher: string;
  progress: number;
};

type CourseStatus = {
  is_favorite_course: boolean;
  is_cart_item: boolean;
  is_course_enrollment: boolean;
};

type SearchCourseResponse = {
  data: Course[];
  total: number;
  totalPages: number;
};

type MyCourse = {
  id: number;
  title: string;
  thumbnail: string;
  original_price: number;
  discounted_price: number;
  status: string;
  created_at: string;
  total_students: number;
};

type MyCourseResponse = {
  data: MyCourse[];
  total: number;
  totalPages: number;
};

type AllCoursesResponse = {
  data: CourseDetail[];
  total: number;
  totalPages: number;
};

export type {
  Course,
  EnrolledCourse,
  CoursesResponse,
  CourseInstructorResponse,
  CourseStatus,
  CourseDetail,
  CourseDetailResponse,
  SearchCourseResponse,
  MyCourse,
  MyCourseResponse,
  AllCoursesResponse,
};
