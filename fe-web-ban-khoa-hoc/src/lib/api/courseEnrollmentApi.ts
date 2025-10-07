import { privateApi } from "../axios/axiosInstances";

export const getMyCourseEnrollments = async ({
  limit,
  page,
  keyword,
  instructor,
  last_activity,
  status,
}: {
  limit: number;
  page: number;
  keyword: string;
  instructor: string;
  last_activity: string;
  status: string;
}) => {
  try {
    const res = await privateApi.get("/course-enrollments/me", {
      params: {
        limit,
        page,
        keyword,
        instructor,
        last_activity,
        status,
      },
    });
    return res.data;
  } catch (error) {
    throw error;
  }
};
