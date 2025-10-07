import { privateApi, publicApi } from "../axios/axiosInstances";

export const getRatingsByCourseId = async (params: {
  limit: number;
  page: number;
  courseId: number;
  sort?: string;
}) => {
  try {
    const res = await publicApi.get(`/ratings/course/${params.courseId}`, {
      params,
    });
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const getRatingStatsByCourseId = async (courseId: number) => {
  try {
    const res = await publicApi.get(`/ratings/course/${courseId}/stats`);
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const checkUserReviewedCourse = async (courseId: number) => {
  try {
    const res = await privateApi.get(`/ratings/course/${courseId}/check-rated`);
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const createCourseRating = async ({
  courseId,
  data,
}: {
  courseId: number;
  data: any;
}) => {
  try {
    await privateApi.post(`/ratings/course/${courseId}/rate`, data);
  } catch (error) {
    throw error;
  }
};
