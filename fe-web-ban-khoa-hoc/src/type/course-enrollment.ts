type CourseEnrollment = {
  id: number;
  course: CourseProgress;
};

type CourseEnrollmentsResponse = {
  data: CourseEnrollment[];
  total: number;
  totalPages: number;
};

export type { CourseEnrollment, CourseEnrollmentsResponse };
