import { privateApi } from "../axios/axiosInstances";

export const getMyDashboard = async () => {
  try {
    const res = await privateApi.get("/instructors/dashboard");
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const getMyInstructors = async () => {
  try {
    const res = await privateApi.get("/instructors/my-instructors");
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const getInstructorInfo = async (instructorId: string) => {
  try {
    const res = await privateApi.get(`/instructors/${instructorId}/info`);
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const getInstructorCourses = async ({
  instructorId,
  limit,
  page,
}: {
  instructorId: string;
  limit: number;
  page: number;
}) => {
  try {
    const res = await privateApi.get(`/instructors/${instructorId}/courses`, {
      params: {
        limit,
        page,
      },
    });
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const getStudentsByCourseId = async ({
  courseId,
  keyword,
  limit,
  page,
}: {
  courseId: number;
  keyword: string;
  limit: number;
  page: number;
}) => {
  try {
    const res = await privateApi.get(
      `/instructors/course/${courseId}/students`,
      {
        params: {
          limit,
          page,
          keyword,
        },
      }
    );
    return res.data;
  } catch (error) {
    throw error;
  }
};
